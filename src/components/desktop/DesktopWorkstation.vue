<template>
  <!-- Full-width wallpaper: four 1980s machines on a workbench, with a drawing title block -->
  <div class="workstation" aria-hidden="true">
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
    <div class="bench">
      <img v-for="machine in machines" :key="machine" :src="machine" alt="" class="machine" />
    </div>
  </div>
</template>

<script setup lang="ts">
import ibm5150 from "@/assets/retro/wallpaper/ibm5150.png";
import macintosh from "@/assets/retro/wallpaper/macintosh.png";
import pet from "@/assets/retro/wallpaper/pet.png";
import ti99 from "@/assets/retro/wallpaper/ti99.png";
import { profile } from "@/data/portfolio";

const machines = [pet, ibm5150, macintosh, ti99];
</script>

<style scoped>
.workstation {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
/* Sizes are whole multiples of the 32px drawings */
.bench {
  position: absolute;
  inset: auto 0 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 1rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-accent);
}
.bench::before {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 1.5rem;
  border-top: 2px solid var(--color-accent);
  background: #9aa39a url("../../assets/retro/textures/dither.svg");
}
.machine {
  position: relative;
  width: 64px;
  image-rendering: pixelated;
}
.title-block {
  position: absolute;
  top: 2rem;
  right: 2rem;
  display: none;
  width: 256px;
  border: 1px solid var(--color-accent);
  background: var(--color-surface);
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
  border-top: 1px solid var(--color-accent);
}
.name {
  color: var(--color-secondary);
}
@media (min-width: 900px) and (min-height: 560px) {
  .title-block {
    display: block;
  }
  .bench {
    justify-content: flex-end;
    gap: 2.5rem;
    padding-right: 3rem;
  }
  .machine {
    width: 160px;
  }
}
/* Shorter screens: smaller machines, so they stay clear of the icons */
@media (min-width: 900px) and (max-height: 760px) {
  .machine {
    width: 96px;
  }
}
</style>
