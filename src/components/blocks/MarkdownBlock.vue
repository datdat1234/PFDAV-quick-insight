<script setup>
import { computed } from 'vue'
import { renderMarkdown } from '../../utils/markdown.js'

const props = defineProps({
  content: { type: String, required: true },
})

const html = computed(() => renderMarkdown(props.content))
</script>

<template>
  <div class="markdown-block" v-html="html"></div>
</template>

<style scoped>
.markdown-block {
  color: var(--text);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.markdown-block :deep(p) {
  max-width: 72ch;
}

.markdown-block :deep(ul),
.markdown-block :deep(ol) {
  margin: 0;
  padding-left: 1.4em;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 80ch;
}

.markdown-block :deep(li > ul),
.markdown-block :deep(li > ol) {
  margin-top: 6px;
}

.markdown-block :deep(code) {
  background: var(--surface-2);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.9em;
}

.markdown-block :deep(.math) {
  white-space: nowrap;
}

.markdown-block :deep(a) {
  overflow-wrap: anywhere;
}
</style>
