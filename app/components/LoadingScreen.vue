<template>
  <div
    class="loading-screen"
    :class="{ hide: isHidden }"
  >
    <div class="loading-text-wrap">
      <Transition name="fade" mode="out-in">
        <h1
          :key="currentGreeting"
          class="loading-title"
        >
          {{ currentGreeting }}
        </h1>
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const greetings = [
  { text: "Halo", delay: 280 },
  { text: "こんにちは", delay: 120 },
  { text: "Hello", delay: 120 },
  { text: "Bonjour", delay: 120 },
  { text: "ꦱꦸꦒꦼꦁ ꦫꦮꦸꦃ", delay: 120 },
];

const currentGreeting = ref("");
const isHidden = ref(false);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

onMounted(async () => {
  for (const item of greetings) {
    currentGreeting.value = item.text;
    await wait(item.delay);
  }

  await wait(120);

  isHidden.value = true;
});
</script>

<style scoped>
.loading-screen {
  position: fixed;
  inset: 0;
  z-index: 9999;

  display: flex;
  justify-content: center;
  align-items: center;

  background: var(--cswhite);

  transition:
    opacity .3s ease,
    visibility .3s ease;
}

.loading-screen.hide {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.loading-text-wrap {
  text-align: center;
}

.loading-title {
  font-family: "SF Pro Text", sans-serif;
  font-weight: 700;
  font-size: clamp(2.5rem, 8vw, 5rem);
  color: var(--csblack);
  letter-spacing: -.05em;
  line-height: 1;
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity .14s ease,
    transform .14s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.fade-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.fade-leave-from {
  opacity: 1;
  transform: translateY(0);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>