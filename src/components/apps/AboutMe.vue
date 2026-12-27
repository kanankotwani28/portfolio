<template>
  <div ref="root" class="app-page">
    <header>
      <PixelIcon name="computer" class="float-right !w-18 !h-18 ml-3" />
      <h1 class="text-3xl font-semibold tracking-tight">{{ profile.name }}</h1>
      <p class="meta mt-1">{{ profile.role }} · {{ profile.location }}</p>
      <p class="mt-4 text-lg leading-relaxed">{{ profile.summary }}</p>
    </header>

    <section>
      <h2 class="section-title">Start here</h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button
          v-for="item in shortcuts"
          :key="item.id"
          class="panel tile"
          @click="openWindow(item.id)"
        >
          <PixelIcon :name="item.icon" />
          <span class="font-medium">{{ item.label }}</span>
          <span class="meta">{{ item.hint }}</span>
        </button>
      </div>
    </section>

    <section>
      <h2 class="section-title">Toolbox</h2>
      <dl class="panel divided">
        <div v-for="(items, area) in skills" :key="area" class="row">
          <dt class="meta">{{ area }}</dt>
          <dd>{{ items.join(", ") }}</dd>
        </div>
      </dl>
    </section>

    <section>
      <h2 class="section-title">Now</h2>
      <p>{{ profile.now }}</p>
    </section>
  </div>
</template>

<script lang="ts" setup>
import PixelIcon from "@/components/PixelIcon.vue";
import useWindowState from "@/composables/useWindowState";
import { useStaggerIn } from "@/composables/useStaggerIn";
import { profile, skills } from "@/data/portfolio";

const { openWindow } = useWindowState();
const root = useStaggerIn();
const shortcuts = [
  { id: "projects", icon: "folder", label: "Projects", hint: "Featured work first" },
  { id: "experience", icon: "briefcase", label: "Experience", hint: "Research and internships" },
  { id: "contact", icon: "mail", label: "Contact", hint: "Email and profiles" },
];
</script>
