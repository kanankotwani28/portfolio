<template>
  <div class="h-full flex flex-col">
    <div class="app-page flex-1 min-h-0">
      <p class="flex gap-4">
        <a class="text-link" :href="pdf" target="_blank" rel="noopener noreferrer">Open PDF</a>
        <a class="text-link" :href="pdf" download>Download PDF</a>
      </p>
      <img
        :src="page"
        class="panel w-full"
        width="1530"
        height="1980"
        :alt="`Résumé of ${profile.name}. Open the PDF to read it as text.`"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { profile } from "@/data/portfolio";

// Public copy of the résumé, with the phone number removed
const pdf = `${import.meta.env.BASE_URL}resume/Kanan_Kotwani_resume.pdf`;
const page = `${import.meta.env.BASE_URL}resume/Kanan_Kotwani_resume.png`;
</script>
