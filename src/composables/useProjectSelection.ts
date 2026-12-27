import { ref } from "vue";

// Shared so the status bar can open the Projects window on a particular project
export const selectedProjectId = ref<string | null>(null);
