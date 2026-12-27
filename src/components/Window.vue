<script setup lang="ts">
import { useMediaQuery, useWindowSize } from "@vueuse/core";
import VueDraggableResizable from "vue-draggable-resizable";
import "vue-draggable-resizable/style.css";

import { computed } from "vue";
import { useSettings } from "@/composables/useSettings";
import { useWindowController } from "@/composables/useWindowController";
import type { WindowItem } from "@/types";

const props = defineProps<{ window: WindowItem; active: boolean }>();
const emit = defineEmits<{
  (e: "close", id: number): void;
  (e: "focus", id: number): void;
}>();

const { settings } = useSettings();
const isMobile = useMediaQuery("(max-width: 768px)");
const { height: viewportHeight } = useWindowSize();

const { position, title, contentComponent, onDrag, onDragStop, onMousedown, handleClose, focus } =
  useWindowController(props.window, emit);
const titleId = computed(() => `window-title-${props.window.id}`);

// Computed dimensions
const width = computed(() => props.window.app.size.width);
const height = computed(() =>
  isMobile.value
    ? props.window.app.mobileSize?.height || props.window.app.size.height
    : // Never taller than the screen, so the bottom of a window stays reachable
      Math.min(props.window.app.size.height, viewportHeight.value - 24),
);
</script>

<template>
  <VueDraggableResizable
    class="window max-w-dvw bg-transparent"
    :class="[
      settings.theme,
      isMobile ? (props.window.app.mobileSize?.height ? '' : '!h-dvh !max-h-full') : '',
    ]"
    :draggable="!isMobile"
    :resizable="false"
    :drag-handle="'.drag-handle'"
    :x="isMobile ? 0 : position.x"
    :y="isMobile ? 0 : position.y"
    :w="width"
    :h="height"
    :z="props.window.zIndex"
    @activated="focus"
    @dragging="onDrag"
    @drag-stop="onDragStop"
  >
    <div
      ref="windowRef"
      :class="[settings.theme, { inactive: !props.active }]"
      class="window-container bg-primary border-2 border-accent overflow-hidden flex flex-col md:w-full h-full p-0.5 md:m-2"
      :aria-labelledby="titleId"
      role="dialog"
      @mousedown="onMousedown"
    >
      <!-- Title Bar -->
      <div
        class="title-bar drag-handle flex items-center justify-between md:cursor-grab border-2 border-b-0 border-accent h-7 shrink-0 bg-title-bar"
      >
        <div class="flex items-center mx-auto pl-6">
          <span :id="titleId" class="text-sm font-medium truncate max-w-[200px]">{{ title }}</span>
        </div>
        <div class="flex items-center border-l-2 border-accent h-full">
          <button
            :class="settings.theme"
            class="close-btn relative w-6 h-full flex items-center justify-center hover:bg-selected cursor-pointer"
            aria-label="Close window"
            title="Close"
            @click.stop="handleClose"
          >
            <div class="w-3 h-0.5 bg-accent rotate-45 absolute"></div>
            <div class="w-3 h-0.5 bg-accent -rotate-45 absolute"></div>
          </button>
        </div>
      </div>

      <!-- Window Content -->
      <div class="window-content flex-1 overflow-auto border-2 border-accent">
        <component :is="contentComponent" v-if="contentComponent" :type="props.window.app.id" />
        <div v-else class="h-full flex items-center justify-center text-zinc-400">
          Window content not available
        </div>
      </div>
    </div>
  </VueDraggableResizable>
</template>

<style>
/* Make sure draggable areas are interactive */
.vdr {
  pointer-events: auto;
  border: none;
}

.window-content {
  scrollbar-width: thin;
}
.window-container {
  color: var(--color-secondary);
  box-shadow: 0 14px 32px -12px rgb(20 24 21 / 0.38);
  transition:
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

/* Unfocused windows recede: lighter frame, muted title, flatter shadow */
.window-container.inactive {
  box-shadow: 0 4px 12px -8px rgb(20 24 21 / 0.3);
  border-color: color-mix(in srgb, var(--color-accent) 45%, var(--color-primary)) !important;
}

.window-container.inactive .title-bar {
  color: var(--color-muted);
}

.window-content {
  scrollbar-color: var(--color-line) transparent;
}
</style>
