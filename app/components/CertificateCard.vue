<template>
  <article
    class="col-span-12 lg:col-span-6 project-card p-4 rounded-2xl"
    @click="$emit('open', certificate)"
  >
    <img
      :src="certificate.image"
      class="project-image"
      :alt="certificate.title"
      loading="lazy"
      decoding="async"
    />

    <div class="project-body">
      <div class="flex justify-between items-start mt-2">
        <h3>
          {{ certificate.title }}
        </h3>

        <span class="featured">
          {{ certificate.year }}
        </span>
      </div>

      <p class="text-gray mt-2" style="font-size: small;">
        {{ certificate.source }}
      </p>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  certificate: {
    id: number;
    title: string;
    source: string;
    image: string;
    year: string;
    url: string;
  };
}>();

defineEmits(["open"]);
</script>