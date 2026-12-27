<template>
  <footer class="task-bar">
    <ul
      class="flex h-full min-w-0 flex-1 items-center gap-1 overflow-x-auto"
      aria-label="Running apps"
    >
      <li v-for="item in running" :key="item.id" class="shrink-0">
        <button
          class="task-button"
          :aria-current="item.id === activeWindow?.id ? 'true' : undefined"
          @click="focusWindow(item.id)"
        >
          {{ item.app.title }}
        </button>
      </li>
      <li v-if="!running.length" class="px-1">No apps open</li>
    </ul>
    <button class="featured" @click="openFeatured">
      <PixelIcon name="cpu" class="!w-4 !h-4" />
      <span class="hidden sm:inline">Featured:</span>
      <span class="truncate">{{ featured.name }}</span>
    </button>
  </footer>
</template>

<script setup lang="ts">
import { computed } from "vue";

import PixelIcon from "@/components/PixelIcon.vue";
import { selectedProjectId } from "@/composables/useProjectSelection";
import useWindowState from "@/composables/useWindowState";
import { featuredProjects } from "@/data/portfolio";

const { windows, activeWindow, focusWindow, openWindow } = useWindowState();
// Opening order, so buttons do not jump around when focus changes
const running = computed(() => [...windows.value].sort((a, b) => a.id - b.id));
const featured = featuredProjects[0]!;
const openFeatured = () => {
  selectedProjectId.value = featured.id;
  openWindow("projects");
};
</script>
