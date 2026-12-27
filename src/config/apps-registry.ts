import { defineAsyncComponent } from "vue";

import type { AppConfig } from "@/types";

export const APPS: AppConfig[] = [
  {
    id: "about_me",
    label: "About Me",
    title: "About Me",
    component: defineAsyncComponent(() => import("@/components/apps/AboutMe.vue")),
    width: 600,
    height: 640,
    showOnDesktop: true,
  },
  {
    id: "projects",
    label: "Projects",
    title: "Projects",
    component: defineAsyncComponent(() => import("@/components/apps/ProjectsApp.vue")),
    width: 720,
    height: 620,
    showOnDesktop: true,
  },
  {
    id: "experience",
    label: "Experience",
    title: "Experience",
    component: defineAsyncComponent(() => import("@/components/apps/ExperienceApp.vue")),
    width: 640,
    height: 620,
    showOnDesktop: true,
  },
  {
    id: "resume",
    label: "Résumé",
    title: "Résumé",
    component: defineAsyncComponent(() => import("@/components/apps/ResumeApp.vue")),
    width: 640,
    height: 640,
    showOnDesktop: true,
  },
  {
    id: "contact",
    label: "Contact",
    title: "Contact",
    component: defineAsyncComponent(() => import("@/components/apps/ContactApp.vue")),
    width: 440,
    height: 360,
    mobileSize: {
      height: 360,
    },
    showOnDesktop: true,
  },
  {
    id: "terminal",
    label: "Terminal",
    title: "Terminal",
    component: defineAsyncComponent(() => import("@/components/apps/Terminal.vue")),
    showOnDesktop: true,
  },
  {
    id: "weather",
    label: "Weather",
    title: "Weather",
    component: defineAsyncComponent(() => import("@/components/apps/Weather.vue")),
    height: 320,
    showOnDesktop: true,
  },
  {
    id: "music",
    label: "Music Player",
    title: "Music Player",
    component: defineAsyncComponent(() => import("@/components/apps/MusicPlayer.vue")),
    height: 400,
    mobileSize: {
      height: 400,
    },
    showOnDesktop: true,
  },
  {
    id: "analogClock",
    label: "Analog Clock",
    title: "Analog Clock",
    component: defineAsyncComponent(() => import("@/components/apps/AnalogClock.vue")),
    width: 240,
    height: 240,
    mobileSize: {
      height: 240,
    },
    showOnDesktop: true,
  },
  {
    id: "calculator",
    label: "Calculator",
    title: "Calculator",
    component: defineAsyncComponent(() => import("@/components/apps/Calculator.vue")),
    width: 340,
    height: 360,
    mobileSize: {
      height: 360,
    },
    showOnDesktop: true,
  },
  {
    id: "digitalClock",
    label: "Digital Clock",
    title: "Digital Clock",
    component: defineAsyncComponent(() => import("@/components/apps/DigitalClock.vue")),
    width: 360,
    height: 80,
    mobileSize: {
      height: 80,
    },
    showOnDesktop: true,
  },
  {
    id: "settings",
    label: "Settings",
    title: "System Settings",
    component: defineAsyncComponent(() => import("@/components/apps/SettingsApp.vue")),
    width: 720,
    height: 540,
    showOnDesktop: true,
  },
];

// Helper function to get app configuration by id
export const getAppById = (id: string) => {
  return APPS.find((app) => app.id === id);
};

export const getDesktopApps = () => {
  return APPS.filter((app) => app.showOnDesktop);
};

export const getComponentById = (id: string) => {
  const app = getAppById(id);
  if (!app) {
    throw new Error(`No app configuration found for: ${id}`);
  }
  if (!("component" in app)) {
    throw new Error(`App configuration for ${id} does not define a window component`);
  }
  return app.component;
};
