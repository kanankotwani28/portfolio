<template>
  <header class="menu-bar">
    <button class="menu-item font-semibold" @click="openWindow('about_me')">
      {{ profile.name }}
    </button>
    <nav aria-label="Main menu" class="hidden sm:flex h-full">
      <button v-for="item in menu" :key="item.id" class="menu-item" @click="openWindow(item.id)">
        {{ item.label }}
      </button>
    </nav>
    <div class="ml-auto flex h-full items-center">
      <a
        v-for="link in links"
        :key="link.label"
        :href="link.href"
        class="menu-item"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="link.label"
        :title="link.label"
      >
        <PixelIcon :name="link.icon" class="!w-4 !h-4" />
      </a>
      <button
        class="menu-item clock"
        title="Open digital clock"
        @click="openWindow('digitalClock')"
      >
        <time :datetime="now.toISOString()">{{ clock }}</time>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useNow } from "@vueuse/core";
import { computed } from "vue";

import PixelIcon from "@/components/PixelIcon.vue";
import { useSettings } from "@/composables/useSettings";
import useWindowState from "@/composables/useWindowState";
import { contacts, profile } from "@/data/portfolio";

const { openWindow } = useWindowState();
const { settings } = useSettings();
const now = useNow({ interval: 1000 });
const clock = computed(() =>
  now.value.toLocaleString("en-GB", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: settings.value.clockFormat === "12h",
  }),
);

const menu = [
  { id: "about_me", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "resume", label: "Résumé" },
  { id: "contact", label: "Contact" },
];
const icons: Record<string, string> = { Email: "mail", GitHub: "github", LinkedIn: "linkedin" };
const links = contacts
  .filter((c) => icons[c.label])
  .map((c) => ({ label: c.label, href: c.link, icon: icons[c.label]! }));
</script>
