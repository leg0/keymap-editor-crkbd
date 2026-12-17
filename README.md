# My Colemak DHm

This is a customization of the ZMK config for the Corne keyboard with machine
readable layout and keymap definitions for use with [keymap-editor] tool.

This repo defines the Colemak DHm layout, and adds support for nice_view lcd
displays

The layers look like this:
[https://github.com/caksoylar/keymap-drawer](https://keymap-drawer.streamlit.app/?zmk_url=https%3A%2F%2Fgithub.com%2Fleg0%2Fkeymap-editor-crkbd%2Fblob%2Fmain%2Fconfig%2Fcorne.keymap)

## What's included

This repo provides my corne 6x3 keymap ([`config/corne.keymap`]), and a metadata
file ([`config/corne.json`]) to describe the layout and other features of a corne
keyboard in a way that the keymap editor can use.

## nice!view display

The left half's nice!view shows the stock ZMK status screen (battery, output,
Bluetooth profiles and layer name), except that the WPM graph is replaced with
Caps Lock, Num Lock and Scroll Lock indicators as reported by the host: a filled
row means the lock is on. This screen is a Zephyr module in this repo
([`nice_view_status`]), derived from ZMK's nice!view status widget and enabled in
[`config/corne_left.conf`]. The right half's display is unchanged.

## Releases

Pushing a `vX.Y` tag (e.g. `v1.2`) creates a GitHub release with the
`firmware.zip` built from that commit.

[keymap-editor]:https://nickcoutsos.github.io/keymap-editor/
[keymap-layout-tools]:https://nickcoutsos.github.io/keymap-layout-tools/
[`config/corne.keymap`]:config/corne.keymap
[`config/corne.json`]:config/corne.json
[`config/corne_left.conf`]:config/corne_left.conf
[`nice_view_status`]:nice_view_status
[template]:https://github.com/nickcoutsos/keymap-editor-demo-crkbd/generate
