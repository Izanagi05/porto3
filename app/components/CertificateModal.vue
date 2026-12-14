<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="show && certificate"
        class="project-modal-overlay"
        @click.self="$emit('close')"
      >
        <div class="project-modal">
          <div class="project-modal-header">
            <div>
              <h2>{{ certificate.title }}</h2>
              <p class="text-gray mt-2">
                {{ certificate.source }} • {{ certificate.year }}
              </p>
            </div>

            <div class="project-close" @click="$emit('close')">✕</div>
          </div>

          <div class="project-modal-body">
            <img
              :src="certificate.image"
              height="250"
              decoding="async"
              class="project-modal-image"
              :alt="certificate.title"
            />

            <div class="mt-4">
              <p class="text-gray" style="font-size: small;">
                Diperoleh dari
              </p>
              <p class="font-medium mt-1">
                {{ certificate.source }}
              </p>
            </div>

            <div class="project-links justify-end mt-6">
              <a
                :href="certificate.url"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link btn-default font-medium px-4 py-3 rounded-2xl"
              >
                View Certificate
              </a>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
defineProps<{
  show: boolean;
  certificate: {
    id: number;
    title: string;
    source: string;
    image: string;
    year: string;
    url: string;
  } | null;
}>();

defineEmits(["close"]);
</script>