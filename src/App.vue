<script setup lang="ts">
import { onMounted } from "vue";
import { useStorage } from "@vueuse/core";

import useWindowState from "@/composables/useWindowState";
import Desktop from "@/components/Desktop.vue";

const { openWindow } = useWindowState();

onMounted(() => {
  // First visit: open About Me, to the right of the desktop icons
  const firstRun = useStorage("os-first-run", true);
  if (firstRun.value) {
    setTimeout(() => {
      openWindow("about_me", undefined, { x: Math.max(0, window.innerWidth * 0.3), y: 32 });
      firstRun.value = false;
    }, 700);
  }
});
</script>

<template>
  <div v-cloak>
    <Desktop />
  </div>
</template>

<style>
/* v-cloak to prevent flash of unstyled content */
[v-cloak] {
  display: none;
}

.theme-workshop {
  --color-primary: #e6e5df;
  --color-surface: #f4f3ee;
  --color-panel: #fbfaf7;
  --color-line: #c8cbc4;
  --color-secondary: #202421;
  --color-muted: #565d57;
  --color-accent: #303632;
  --color-title-bar: #e6e5df;
  --color-selected: #748579;
  --color-link: #475a4d;
  --color-signal: #855634;
}

.theme-minimal {
  --color-primary: #fafafa;
  --color-secondary: #18181b;
  --color-accent: #09090b;
  --color-title-bar: var(--color-primary);
  --color-selected: #a1a1aa;
}

.theme-cozy {
  --color-primary: #f1e9d6;
  --color-secondary: #373426;
  --color-accent: #645a46;
  --color-title-bar: var(--color-primary);
  --color-selected: #c2a37a;
}

.theme-paper {
  --color-primary: #f6f2ec;
  --color-secondary: #4e4e4e;
  --color-accent: #9c9b96;
  --color-title-bar: var(--color-primary);
  --color-selected: var(--color-accent);
}

.theme-pastel {
  --color-primary: #f3d7d1;
  --color-secondary: #2d1f22;
  --color-accent: #5e524d;
  --color-title-bar: #f7ede3;
  --color-selected: #f58583;
}

.bg-primary {
  background-color: var(--color-primary, #fff) !important;
}

.bg-secondary {
  background-color: var(--color-secondary) !important;
}

.bg-accent {
  background-color: var(--color-accent) !important;
}

.text-secondary {
  color: var(--color-secondary) !important;
}

.text-selected {
  color: var(--color-selected) !important;
}

.border-primary {
  border-color: var(--color-primary) !important;
}

.border-accent {
  border-color: var(--color-accent) !important;
}

.bg-title-bar {
  background-color: var(--color-title-bar, #fafafa) !important;
}

.bg-selected {
  background-color: var(--color-selected) !important;
}

:root {
  --font-sans: "Departure Mono", ui-monospace, monospace;
  --font-mono: "Departure Mono", ui-monospace, monospace;
}

/* Older themes only define the base colours; derive the rest */
.theme-minimal,
.theme-cozy,
.theme-paper,
.theme-pastel {
  --color-surface: color-mix(in srgb, var(--color-primary) 55%, white);
  --color-panel: color-mix(in srgb, var(--color-primary) 20%, white);
  --color-line: color-mix(in srgb, var(--color-accent) 30%, var(--color-primary));
  --color-muted: color-mix(in srgb, var(--color-secondary) 80%, white);
  --color-link: var(--color-secondary);
  --color-signal: var(--color-muted);
}

body {
  margin: 0;
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow: hidden;
  user-select: none;
}

/* Shared building blocks for app windows */
.app-page {
  height: 100%;
  overflow-y: auto;
  padding: 1.25rem 1.5rem 1.5rem;
  background: var(--color-surface);
  color: var(--color-secondary);
  font-size: 0.9375rem;
  line-height: 1.55;
  user-select: text;
}
.app-page > * + * {
  margin-top: 1.5rem;
}
.meta {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-muted);
}
.section-title {
  font-size: 0.9375rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  padding-bottom: 0.25rem;
  border-bottom: 1px solid var(--color-line);
}
.panel {
  background: var(--color-panel);
  border: 1px solid var(--color-line);
  border-radius: 2px;
}
.divided > * + * {
  border-top: 1px solid var(--color-line);
}
.row {
  display: grid;
  grid-template-columns: 9rem 1fr;
  gap: 0.75rem;
  padding: 0.6rem 0.9rem;
  align-items: baseline;
}
@media (max-width: 480px) {
  .row {
    grid-template-columns: 1fr;
    gap: 0.15rem;
  }
}
.tile,
.list-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
  text-align: left;
  cursor: pointer;
}
.tile {
  padding: 0.75rem 0.9rem;
}
.list-item {
  width: 100%;
  padding: 0.6rem 0.9rem;
}
.tile:hover,
.list-item:hover,
.contact-link:hover {
  border-color: var(--color-selected);
  background: color-mix(in srgb, var(--color-selected) 14%, var(--color-panel));
}
.status {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-signal);
}
.text-link {
  color: var(--color-link);
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
.text-muted-ink {
  color: var(--color-muted);
}
.bullets {
  list-style: square;
  padding-left: 1.1rem;
}
.bullets li + li {
  margin-top: 0.35rem;
}
.bar-row {
  display: grid;
  grid-template-columns: 9.5rem 1fr 3.5rem;
  align-items: center;
  gap: 0.5rem;
}
.bar-track {
  display: block;
  height: 0.5rem;
  background: color-mix(in srgb, var(--color-line) 45%, transparent);
}
.bar-fill {
  display: block;
  height: 100%;
  background: var(--color-muted);
}
.bar-fill.bar-accent {
  background: var(--color-selected);
}
.status-bar {
  padding: 0.2rem 0.75rem;
  border-top: 1px solid var(--color-line);
  background: var(--color-primary);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--color-muted);
}
:focus-visible {
  outline: 2px solid var(--color-selected);
  outline-offset: 2px;
}

/* Smooth transitions for layout changes */
.terminal-input:focus-visible {
  outline: none;
}

.grid {
  transition: grid-template-columns 0.3s ease;
}
</style>
