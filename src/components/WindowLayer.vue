<script setup lang="ts">
import { computed } from "vue";
import Window from "@/components/Window.vue";
import type { WindowItem } from "@/types";

const props = defineProps<{
  windows: WindowItem[];
}>();

const topZIndex = computed(() => Math.max(0, ...props.windows.map((w) => w.zIndex)));

const emit = defineEmits(["close", "focus"]);
</script>

<template>
  <div
    class="window-manager absolute inset-0 pointer-events-none w-full h-full flex items-center justify-center md:block"
    aria-label="Open windows"
    role="region"
  >
    <Window
      v-for="window in windows"
      :key="window.id"
      :window="window"
      :active="window.zIndex === topZIndex"
      @close="emit('close', $event)"
      @focus="emit('focus', $event)"
    />
  </div>
</template>
