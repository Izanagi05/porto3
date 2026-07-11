import { computed, onMounted, onUnmounted, ref } from "vue";

export const useBreakpoint = () => {
  const width = ref(0);

  const update = () => {
    width.value = window.innerWidth;
  };

  onMounted(() => {
    update();
    window.addEventListener("resize", update);
  });

  onUnmounted(() => {
    window.removeEventListener("resize", update);
  });

  return {
    width,

    xs: computed(() => width.value < 640),
    sm: computed(() => width.value >= 640 && width.value < 768),
    md: computed(() => width.value >= 768 && width.value < 1024),
    lg: computed(() => width.value >= 1024 && width.value < 1280),
    xl: computed(() => width.value >= 1280 && width.value < 1536),
    xxl: computed(() => width.value >= 1536),

    smAndUp: computed(() => width.value >= 640),
    mdAndUp: computed(() => width.value >= 768),
    lgAndUp: computed(() => width.value >= 1024),

    smAndDown: computed(() => width.value < 768),
    mdAndDown: computed(() => width.value < 1024),
    lgAndDown: computed(() => width.value < 1280),

    mobile: computed(() => width.value < 768),
    tablet: computed(() => width.value >= 768 && width.value < 1024),
    desktop: computed(() => width.value >= 1024),
  };
};