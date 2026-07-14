<template>
  <article
    :class="[lgAndUp?'col-span-6':'col-span-12','project-card p-4 rounded-2xl']"
    @click="$emit('open', certificate)"
  >
    <img
      :src="certificate.image"
      class="project-image"
      :alt="certificate.title"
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

const { lgAndUp } = useBreakpoint();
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