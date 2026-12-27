<template>
  <div class="h-full flex flex-col">
    <div ref="scroller" class="app-page flex-1 min-h-0">
      <!-- Detail -->
      <article v-if="selected" class="space-y-5">
        <button class="text-link meta" @click="select(null)">← All projects</button>
        <header>
          <h2 class="text-2xl font-semibold tracking-tight">{{ selected.name }}</h2>
          <p class="mt-1">{{ selected.tagline }}</p>
          <p class="status mt-2">{{ selected.status }}</p>
        </header>

        <figure v-if="selected.flow" class="figure">
          <ol class="figure-flow" aria-label="Pipeline">
            <li v-for="step in selected.flow" :key="step">
              <div class="figure-block meta">{{ step }}</div>
            </li>
          </ol>
          <figcaption class="meta">Fig. 1. {{ selected.name }} pipeline</figcaption>
        </figure>

        <figure v-if="selected.chart" class="panel p-4">
          <figcaption class="font-medium mb-3">{{ selected.chart.title }}</figcaption>
          <div v-for="row in selected.chart.rows" :key="row.label" class="mb-3">
            <p class="meta mb-1">{{ row.label }}</p>
            <div v-for="bar in bars(row)" :key="bar.name" class="bar-row">
              <span class="meta">{{ bar.name }}</span>
              <span class="bar-track">
                <span class="bar-fill" :class="bar.accent" :style="{ width: bar.value + '%' }" />
              </span>
              <span class="meta text-right">{{ bar.value }}{{ row.unit }}</span>
            </div>
          </div>
          <p class="meta">{{ selected.chart.note }}</p>
        </figure>

        <ul v-if="selected.points.length" class="bullets">
          <li v-for="point in selected.points" :key="point">{{ point }}</li>
        </ul>

        <p class="meta">{{ selected.stack.join(" · ") }}</p>
        <p class="flex gap-4">
          <a
            v-if="selected.repo"
            class="text-link"
            :href="selected.repo"
            target="_blank"
            rel="noopener noreferrer"
            >Source on GitHub ↗</a
          >
          <a
            v-if="selected.demo"
            class="text-link"
            :href="selected.demo"
            target="_blank"
            rel="noopener noreferrer"
            >Live demo ↗</a
          >
        </p>
      </article>

      <!-- Index -->
      <template v-else>
        <section>
          <h2 class="section-title"><PixelIcon name="cpu" />Featured</h2>
          <div class="space-y-3">
            <button
              v-for="project in featuredProjects"
              :key="project.id"
              class="panel tile w-full p-4"
              @click="select(project.id)"
            >
              <span class="text-lg font-semibold">{{ project.name }}</span>
              <span>{{ project.tagline }}</span>
              <span class="meta">{{ project.stack.join(" · ") }}</span>
              <span class="status">{{ project.status }}</span>
            </button>
          </div>
        </section>
        <section v-for="group in groups" :key="group.title">
          <h2 class="section-title"><PixelIcon :name="group.icon" />{{ group.title }}</h2>
          <ul class="panel divided">
            <li v-for="project in group.projects" :key="project.id">
              <button class="list-item" @click="select(project.id)">
                <span class="font-medium">{{ project.name }}</span>
                <span class="text-sm text-muted-ink">{{ project.tagline }}</span>
              </button>
            </li>
          </ul>
        </section>
      </template>
    </div>
    <div class="status-bar">{{ allProjects.length }} projects</div>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from "vue";

import PixelIcon from "@/components/PixelIcon.vue";
import { selectedProjectId } from "@/composables/useProjectSelection";
import {
  aiProjects,
  allProjects,
  featuredProjects,
  softwareProjects,
  type Metric,
} from "@/data/portfolio";

const groups = [
  { title: "Software", icon: "code", projects: softwareProjects },
  { title: "AI and ML", icon: "server", projects: aiProjects },
];

// A reopened window starts at the index
onUnmounted(() => (selectedProjectId.value = null));
const scroller = ref<HTMLElement | null>(null);
const selected = computed(() => allProjects.find((p) => p.id === selectedProjectId.value) ?? null);

const select = (id: string | null) => {
  selectedProjectId.value = id;
  if (scroller.value) scroller.value.scrollTop = 0;
};

const bars = (row: Metric) => {
  const chart = selected.value!.chart!;
  const after = { name: chart.afterLabel, value: row.after, accent: "bar-accent" };
  // A zero baseline (e.g. "fp16 saves nothing") carries no information as a bar
  return row.before === 0
    ? [after]
    : [{ name: chart.beforeLabel, value: row.before, accent: "" }, after];
};
</script>
