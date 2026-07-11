<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useAttrs } from "vue";

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<{
    text: string;
    tag?: keyof HTMLElementTagNameMap;
    intervalMin?: number;
    intervalMax?: number;
    duration?: number;
    chars?: string;
  }>(),
  {
    tag: "span",
    intervalMin: 2500,
    intervalMax: 6000,
    duration: 650,
    chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*+-=?",
  }
);

const attrs = useAttrs();
const display = ref(props.text);

let nextTimer: number | undefined;
let scrambleTimer: number | undefined;

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChar() {
  return props.chars[Math.floor(Math.random() * props.chars.length)];
}

function runScramble() {
  const original = props.text;
  const chars = original.split("");
  const start = performance.now();

  if (scrambleTimer) window.clearInterval(scrambleTimer);

  scrambleTimer = window.setInterval(() => {
    const elapsed = performance.now() - start;
    const progress = Math.min(1, elapsed / props.duration);

    display.value = chars
      .map((ch) => {
        if (ch === " ") return " ";
        if (progress >= 1) return ch;
        return Math.random() < progress ? ch : randomChar();
      })
      .join("");

    if (progress >= 1) {
      if (scrambleTimer) window.clearInterval(scrambleTimer);
      display.value = original;
    }
  }, 35);
}

function schedule() {
  nextTimer = window.setTimeout(() => {
    runScramble();
    schedule();
  }, rand(props.intervalMin, props.intervalMax));
}

onMounted(() => {
  display.value = props.text;
  schedule();
});

onBeforeUnmount(() => {
  if (nextTimer) window.clearTimeout(nextTimer);
  if (scrambleTimer) window.clearInterval(scrambleTimer);
});

const tag = computed(() => props.tag);
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="scramble-text"
    :data-text="text"
  >
    {{ display }}
  </component>
</template>

<style scoped>
.scramble-text {
  display: inline-block;
  will-change: contents;
}
</style>