<template>
  <div class="app-page">
    <ul class="panel divided">
      <li v-for="contact in contacts" :key="contact.label">
        <a
          :href="contact.link"
          target="_blank"
          rel="noopener noreferrer"
          class="row contact-link !items-center !grid-cols-[7rem_1fr]"
        >
          <span class="meta flex items-center gap-2">
            <PixelIcon :name="icons[contact.label] ?? 'code'" />{{ contact.label }}
          </span>
          <span class="break-all">{{ contact.value }}</span>
        </a>
      </li>
    </ul>
    <p class="meta">{{ profile.openTo }}</p>
  </div>
</template>

<script lang="ts" setup>
import PixelIcon from "@/components/PixelIcon.vue";
import { contacts, profile } from "@/data/portfolio";

const icons: Record<string, string> = { Email: "mail", GitHub: "github", LinkedIn: "linkedin" };
</script>
