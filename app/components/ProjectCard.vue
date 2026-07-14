<template>
  <article  :class="[lgAndUp?'col-span-6':'col-span-12','project-card p-4 rounded-2xl']"  @click="$emit('open',project)">
    <img
      :src="project.image"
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
          :key="tag"
          class="badge"
        >
          {{ tag.name }}
        </span>
      </div>
      <div class="flex justify-end mt-4">
        <a :href="project.github" target="_blank" class="project-link btn-default font-medium px-3 py-2  rounded-2xl mr-2" >
                Github
              </a>
              <a :href="project.demo" target="_blank" class="project-link btn-default-outline font-medium px-3 py-2  rounded-2xl">
                Live Demo
              </a>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">

const { lgAndUp } = useBreakpoint();
defineProps<{
  project:any
}>()
defineEmits(["open"])
</script>