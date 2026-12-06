<script setup>
import { computed } from 'vue'

const props = defineProps({
  text: { type: String, required: true },
  /** Notebook heading level (3 = H3 …). Rendered one level below the section title. */
  level: { type: Number, default: 3 },
})

const tag = computed(() => `h${Math.min(Math.max(props.level + 1, 4), 6)}`)
</script>

<template>
  <component :is="tag" class="heading-block" :class="`level-${Math.min(level, 6)}`">{{ text }}</component>
</template>

<style scoped>
.heading-block {
  font-weight: 600;
  color: var(--text);
  margin-top: 8px;
  /* pull the heading closer to the content it introduces (parent gap is 24px) */
  margin-bottom: -10px;
  overflow-wrap: anywhere;
}

.level-3 {
  font-size: 1.2rem;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

.level-4 {
  font-size: 1.08rem;
}

.level-5 {
  font-size: 1rem;
}

.level-6 {
  font-size: 0.95rem;
  color: var(--text-muted);
}
</style>
