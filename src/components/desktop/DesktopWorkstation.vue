<template>
  <!-- Wallpaper drawing with an engineering-drawing title block -->
  <div class="workstation" aria-hidden="true">
    <img :src="terminal" alt="" class="drawing" />
    <dl class="title-block">
      <div>
        <dt>Drawn up by</dt>
        <dd class="name">{{ profile.name }}</dd>
      </div>
      <div>
        <dt>Discipline</dt>
        <dd>Backend, mobile, AI</dd>
      </div>
    </dl>
  </div>
</template>

<script setup lang="ts">
import terminal from "@/assets/retro/wallpaper/terminal.png";
import { profile } from "@/data/portfolio";
</script>

<style scoped>
.workstation {
  position: absolute;
  right: 3rem;
  bottom: 3rem;
  display: none;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  pointer-events: none;
}
@media (min-width: 900px) and (min-height: 560px) {
  .workstation {
    display: flex;
  }
}
.drawing {
  width: 192px; /* exact 3x of the 64px drawing */
  image-rendering: pixelated;
}
.title-block {
  width: 256px;
  border: 1px solid var(--color-muted);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--color-muted);
}
.title-block > div {
  display: grid;
  grid-template-columns: 6.5rem 1fr;
  padding: 0.3rem 0.5rem;
  gap: 0.5rem;
}
.title-block > div + div {
  border-top: 1px solid var(--color-muted);
}
.name {
  color: var(--color-secondary);
}
</style>
