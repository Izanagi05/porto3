<template>
  <article class="col-span-12 lg:col-span-6 project-card p-4 rounded-2xl" @click="$emit('open', project)">
    <img
      :src="project.image"
      :alt="project.title"
      loading="lazy"
      decoding="async"
      class="project-image"
    >
    <div class="project-body">
      <div class="flex justity-between items-start mt-2">
        <h3>
          {{ project.title }}
        </h3>
        <span
          v-if="project.featured"
          class="featured"
        >
          Featured
        </span>
      </div>
      <p class="text-gray2 mt-4">
         {{ project.description.slice(0, 80) }}{{ project.description.length > 80 ? '...' : '' }}
      </p>
      <p class="text-gray mt-2" style="font-size: small;">
        {{ project.year }}
      </p>
      <div class="badge-list">
        <span
          v-for="tag in project.techStack"
          :key="tag.name"
          class="badge"
        >
          {{ tag.name }}
        </span>
      </div>
      <div class="flex justify-end mt-4">
        <a :href="project.github" target="_blank" rel="noopener noreferrer" @click.stop class="project-link btn-default font-medium px-3 py-2  rounded-2xl mr-2" >
                Github
              </a>
              <a :href="project.demo" target="_blank" rel="noopener noreferrer" @click.stop class="project-link btn-default-outline font-medium px-3 py-2  rounded-2xl">
                Live Demo
              </a>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  project:any
}>()
defineEmits(["open"])
</script>