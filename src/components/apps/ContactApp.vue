<template>
  <div class="app-page">
    <ul class="panel divided">
      <li v-for="contact in contacts" :key="contact.label">
        <a :href="contact.link" target="_blank" rel="noopener noreferrer" class="row contact-link">
          <span class="meta">{{ contact.label }}</span>
          <span class="break-all">{{ contact.value }}</span>
        </a>
      </li>
    </ul>
    <p class="meta">Open to collaborating on LLM, retrieval and NLP projects.</p>
  </div>
</template>

<script lang="ts" setup>
import { contacts } from "@/data/portfolio";
</script>
