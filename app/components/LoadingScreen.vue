<template>
  <div
    id="loadingScreen"
    class="loading-screen"
    :class="{ hide: isHidden }"
  >
    <div class="loading-text-wrap">
      <h1
        ref="loadingGreeting"
        class="loading-title"
        :data-text="currentGreeting"
      >
        {{ currentGreeting }}
      </h1>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from "vue";

const greetings = [
  { text: "Halo", delay: 800 },
  { text: "こんにちは", delay: 150 },
  { text: "Hello", delay: 150 },
  { text: "Bonjour", delay: 150 },
  { text: "ꦱꦸꦒꦼꦁ​ ꦫꦮꦸꦃ", delay: 150 },
];

const currentGreeting = ref("");
const loadingGreeting = ref(null);
const isHidden = ref(false);

let cancelled = false;
let glitchTimer = null;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function triggerLoadingGlitch() {
  if (!loadingGreeting.value) return;

  loadingGreeting.value.classList.remove("is-glitching");
  void loadingGreeting.value.offsetWidth;
  loadingGreeting.value.classList.add("is-glitching");

  clearTimeout(glitchTimer);
  glitchTimer = setTimeout(() => {
    loadingGreeting.value?.classList.remove("is-glitching");
  }, 180);
}

async function playGreetingSequence() {
  for (const item of greetings) {
    if (cancelled) return;

    currentGreeting.value = item.text;
    await nextTick();

    triggerLoadingGlitch();
    await wait(item.delay);
  }

  if (!cancelled) {
    isHidden.value = true;
  }
}

onMounted(() => {
  playGreetingSequence();
});

onBeforeUnmount(() => {
  cancelled = true;
  clearTimeout(glitchTimer);
});
</script>

<style scoped>
.loading-screen {
  position: fixed;
  inset: 0;
  z-index: 9999;

  display: grid;
  place-items: center;

  background: var(--cswhite);

  transition:
    opacity 0.35s ease,
    visibility 0.35s ease,
    transform 0.35s ease;
}

.loading-screen.hide {
  opacity: 0;
  visibility: hidden;
  transform: scale(1.01);
  pointer-events: none;
}

.loading-text-wrap {
  text-align: center;
}

.loading-title {
  position: relative;
  display: inline-block;

  font-family: "SF Pro Text", sans-serif;
  font-size: clamp(2.8rem, 8vw, 5rem);
  font-weight: 700;

  color: var(--csblack);

  text-transform: uppercase;
  letter-spacing: -0.06em;
  line-height: 1;

  isolation: isolate;
}

.loading-title::before,
.loading-title::after {
  content: attr(data-text);

  position: absolute;
  inset: 0;

  opacity: 0;
  pointer-events: none;

  color: var(--csblack);
}

.loading-title.is-glitching::before {
  opacity: 1;
  color: #52FFD0;
  animation: loading-glitch-a 160ms steps(2, end) 1;
}

.loading-title.is-glitching::after {
  opacity: 1;
  color: #7dd3fc;
  animation: loading-glitch-b 160ms steps(2, end) 1;
}

.loading-title.is-glitching {
  animation: loading-core 160ms steps(2, end) 1;
}

@keyframes loading-core {
  0% {
    transform: translate(0);
  }
  20% {
    transform: translate(-2px, 1px);
  }
  40% {
    transform: translate(2px, -1px);
  }
  60% {
    transform: translate(-1px, 2px);
  }
  80% {
    transform: translate(1px, -2px);
  }
  100% {
    transform: translate(0);
  }
}

@keyframes loading-glitch-a {
  0% {
    transform: translate(0);
    opacity: 0.8;
  }
  25% {
    transform: translate(-4px, -2px);
    opacity: 0.5;
  }
  50% {
    transform: translate(4px, 2px);
    opacity: 0.7;
  }
  100% {
    transform: translate(0);
    opacity: 0;
  }
}

@keyframes loading-glitch-b {
  0% {
    transform: translate(0);
    opacity: 0.8;
  }
  25% {
    transform: translate(4px, 2px);
    opacity: 0.5;
  }
  50% {
    transform: translate(-4px, -2px);
    opacity: 0.7;
  }
  100% {
    transform: translate(0);
    opacity: 0;
  }
}
</style>