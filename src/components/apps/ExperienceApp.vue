<template>
  <div ref="root" class="app-page">
    <section v-for="group in groups" :key="group.title">
      <h2 class="section-title">{{ group.title }}</h2>
      <ol class="space-y-3">
        <li v-for="role in group.roles" :key="role.org" class="panel p-4">
          <p class="meta">{{ role.period }}</p>
          <h3 class="font-semibold mt-1">{{ role.title }} · {{ role.org }}</h3>
          <p v-if="role.place" class="meta">{{ role.place }}</p>
          <ul v-if="role.points.length" class="bullets mt-2">
            <li v-for="point in role.points" :key="point">{{ point }}</li>
          </ul>
        </li>
      </ol>
    </section>

    <section>
      <h2 class="section-title">Education</h2>
      <div class="panel p-4">
        <h3 class="font-semibold">{{ education.school }}</h3>
        <p>{{ education.degree }}</p>
        <p class="meta">{{ education.result }}</p>
      </div>
    </section>

    <section>
      <h2 class="section-title">Achievements</h2>
      <dl class="panel divided">
        <div v-for="item in achievements" :key="item.label" class="row">
          <dt class="meta">{{ item.label }}</dt>
          <dd>{{ item.text }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { useStaggerIn } from "@/composables/useStaggerIn";
import { achievements, education, experience, research } from "@/data/portfolio";

const root = useStaggerIn();
const groups = [
  { title: "Research", roles: research },
  { title: "Internships", roles: experience },
];
</script>
