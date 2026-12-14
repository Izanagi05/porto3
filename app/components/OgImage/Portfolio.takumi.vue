<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    eyebrow?: string;
  }>(),
  {
    title: "Izanagi Faris Aslam",
    description:
      "Software Engineering student building backend and full stack apps with Laravel, Nuxt JS, and PostgreSQL.",
    eyebrow: "PORTFOLIO • FULL STACK DEVELOPER",
  }
);
</script>

<template>
  <div
    style="
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 64px;
      background-color: #0a0a0a;
      color: #fafafa;
      background-image: radial-gradient(circle at 90% 10%, rgba(82, 255, 208, 0.18), transparent 50%);
    "
  >
    <div style="display: flex; align-items: center;">
      <div
        style="
          display: flex;
          align-items: center;
          padding: 10px 20px;
          border-radius: 9999px;
          border: 1px solid rgba(82, 255, 208, 0.35);
          background-color: rgba(82, 255, 208, 0.1);
          color: #52ffd0;
          font-size: 20px;
          font-weight: 600;
          letter-spacing: 2px;
        "
      >
        {{ eyebrow }}
      </div>
    </div>

    <div style="display: flex; flex-direction: column; gap: 20px;">
      <div
        style="
          font-size: 64px;
          font-weight: 800;
          line-height: 1.1;
          color: #fafafa;
        "
      >
        {{ title }}
      </div>
      <div
        style="
          font-size: 30px;
          line-height: 1.45;
          color: #a1a1aa;
          max-width: 980px;
        "
      >
        {{ description }}
      </div>
    </div>

    <div
      style="
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-top: 1px solid #262626;
        padding-top: 24px;
      "
    >
      <span style="font-size: 26px; font-weight: 700; color: #fafafa;">
        izanagifaris.my.id
      </span>
      <span style="font-size: 22px; color: #52ffd0;">
        Laravel • Nuxt JS • PostgreSQL
      </span>
    </div>
  </div>
</template>
