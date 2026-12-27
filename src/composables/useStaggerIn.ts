import { useMediaQuery } from "@vueuse/core";
import { gsap } from "gsap";
import { onMounted, ref } from "vue";

/** Fade an app's top-level sections in, one after another. */
export function useStaggerIn() {
  const root = ref<HTMLElement | null>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  onMounted(() => {
    if (!root.value || reducedMotion.value) return;
    gsap.from(root.value.children, {
      opacity: 0,
      y: 8,
      stagger: 0.05,
      duration: 0.3,
      delay: 0.15,
      ease: "power2.out",
    });
  });

  return root;
}
