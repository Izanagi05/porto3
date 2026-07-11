<template>
  <div>

    <p class="filter-title">
      Filter by Category
    </p>

    <div class="filter-list">

      <button
        v-for="item in categories"
        :key="item"
        @click="$emit('update:modelValue', item)"
        :class="[
          'filter-btn',
          modelValue===item && 'active'
        ]"
      >
        {{ item }}
      </button>

    </div>

  </div>
</template>

<script setup lang="ts">
defineProps<{
  categories:string[]
  modelValue:string
}>()

defineEmits([
  "update:modelValue"
])
</script>