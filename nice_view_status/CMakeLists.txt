if(CONFIG_ZMK_DISPLAY AND CONFIG_CRKBD_NICE_VIEW_STATUS)
  set(NICE_VIEW_WIDGETS_DIR ${APPLICATION_SOURCE_DIR}/boards/shields/nice_view/widgets)

  zephyr_library()
  zephyr_library_include_directories(${APPLICATION_SOURCE_DIR}/include ${NICE_VIEW_WIDGETS_DIR})
  zephyr_library_sources(
    custom_status_screen.c
    status.c
    ${NICE_VIEW_WIDGETS_DIR}/bolt.c
    ${NICE_VIEW_WIDGETS_DIR}/util.c
  )
endif()
