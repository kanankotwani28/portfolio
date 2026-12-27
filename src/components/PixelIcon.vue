<template>
  <!-- Local, trusted SVG files from src/assets/retro/icons -->
  <span class="pixel-icon" aria-hidden="true" v-html="icons[`../assets/retro/icons/${name}.svg`]" />
</template>

<script lang="ts" setup>
defineProps<{ name: string }>();

const icons = import.meta.glob<string>("../assets/retro/icons/*.svg", {
  eager: true,
  query: "?raw",
  import: "default",
});
</script>
