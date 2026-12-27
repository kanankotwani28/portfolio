<script setup lang="ts">
import { markRaw } from "vue";

import useWindowState from "@/composables/useWindowState";
import { useSettings } from "@/composables/useSettings";
import { getDesktopApps } from "@/config/apps-registry";
import Wallpaper from "@/components/desktop/Wallpaper.vue";
import DesktopIcon from "@/components/desktop/DesktopIcon.vue";
import WindowLayer from "@/components/WindowLayer.vue";

const { windows, openWindow, closeWindow, focusWindow } = useWindowState();
const { settings } = useSettings();

// Make the apps list non-reactive
// as it doesn't change during runtime
// and to avoid unnecessary re-renders
const desktopApps = markRaw(getDesktopApps());
</script>

<template>
  <main
    :class="settings.theme"
    class="relative w-screen h-dvh overflow-hidden select-none text-secondary"
    aria-label="Desktop"
  >
    <!-- Desktop background and icons -->
    <Wallpaper />
    <div
      class="absolute inset-0 min-w-72 flex flex-col gap-2 p-2 md:p-8"
      aria-label="Desktop apps"
      role="navigation"
    >
      <div
        v-memo="[desktopApps]"
        class="min-h-0 flex-1 content-start justify-items-center grid gap-2 grid-cols-3 sm:grid-cols-4 md:grid-flow-col md:grid-cols-none md:grid-rows-[repeat(auto-fill,6.25rem)] md:auto-cols-[5.5rem] md:justify-start md:gap-3"
      >
        <DesktopIcon
          v-for="app in desktopApps"
          :key="app.id"
          :id="app.id"
          :label="app.label"
          :link="app.link"
          @open="openWindow"
        />
      </div>
    </div>

    <!-- Window Layer -->
    <WindowLayer :windows="windows" @close="closeWindow" @focus="focusWindow" />
  </main>
</template>
