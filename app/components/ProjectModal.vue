<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="show && project"
        class="project-modal-overlay"
        @click.self="$emit('close')"
      >
        <div class="project-modal">
          <div class="project-modal-header">
            <div>
              <h2>{{ project.title }}</h2>
              <p class="text-gray mt-2">
                {{ project.category }} • {{ project.year }}
              </p>
            </div>
            <div class="project-close" @click="$emit('close')">✕</div>
          </div>
          <div class="project-modal-body">
            <img
              :src="project.image"
              :alt="project.title"
              height="250"
              decoding="async"
              class="project-modal-image"
            />

            <p class="mt-4">
              {{ project.description }}
            </p>

            <h3 class="mt-6">Technology</h3>

            <div class="project-tech">
              <span
                class="project-tech-item"
                style="font-size: small"
                v-for="tech in project.techStack"
                :key="tech.name"
              >
                <!-- <img :src="'/img/icon/' + tech.icon" width="22" class="mr-2" /> -->
                {{ tech.name }}
              </span>
            </div>
            <div class="project-links justify-end">
              <a :href="project.github" target="_blank" rel="noopener noreferrer" class="project-link btn-default font-medium px-4 py-3  rounded-2xl">
                Github
              </a>
              <a :href="project.demo" target="_blank" rel="noopener noreferrer" class="project-link btn-default-outline font-medium px-4 py-3  rounded-2xl">
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
defineProps({
  show: Boolean,
  project: Object,
}); 

defineEmits(["close"]);
</script>