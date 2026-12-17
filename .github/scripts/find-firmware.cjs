const BUILD_WORKFLOWS = [".github/workflows/build.yml", ".github/workflows/release.yml"];

const isBuildOf = (run, sha) =>
  run.head_sha === sha &&
  ["push", "workflow_dispatch"].includes(run.event) &&
  BUILD_WORKFLOWS.includes(run.path);

// Octokit's paginate.iterator yields each page's list as `data` (not the raw response object).
async function findFirmware({ github, context, sha = context.sha }) {
  for await (const { data } of github.paginate.iterator(
    github.rest.actions.listWorkflowRunsForRepo,
    { ...context.repo, head_sha: sha, status: "success", per_page: 100 },
  )) {
    for (const run of data) {
      if (!isBuildOf(run, sha) || run.conclusion !== "success") continue;
      for await (const { data: artifacts } of github.paginate.iterator(
        github.rest.actions.listWorkflowRunArtifacts,
        { ...context.repo, run_id: run.id, per_page: 100 },
      )) {
        const firmware = artifacts.find(
          (artifact) => artifact.name === "firmware" && !artifact.expired && artifact.size_in_bytes > 0,
        );
        if (firmware) return String(firmware.id);
      }
    }
  }
  return "";
}

async function hasPendingBuild({ github, context, sha }) {
  for await (const { data } of github.paginate.iterator(
    github.rest.actions.listWorkflowRunsForRepo,
    { ...context.repo, head_sha: sha, per_page: 100 },
  )) {
    if (data.some((run) => isBuildOf(run, sha) && run.status !== "completed")) return true;
  }
  return false;
}

// Only use this from pull_request runs: push runs waiting on each other could deadlock.
findFirmware.afterPendingBuilds = async function ({
  github, context, core, sha = context.sha,
  sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
}) {
  let id = await findFirmware({ github, context, sha });
  while (!id && (await hasPendingBuild({ github, context, sha }))) {
    core.info(`Waiting for the running build of ${sha} to finish...`);
    await sleep(30_000);
    id = await findFirmware({ github, context, sha });
  }
  return id;
};

module.exports = findFirmware;
