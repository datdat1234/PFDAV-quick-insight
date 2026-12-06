<script setup>
defineProps({
  content: { type: String, required: true },
})
</script>

<template>
  <div class="output-block" role="region" aria-label="Notebook output" tabindex="0">
    <pre>{{ content }}</pre>
  </div>
</template>

<style scoped>
.output-block {
  background: var(--bg-alt);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: auto;
  max-height: 480px;
}

.output-block pre {
  margin: 0;
  padding: 14px 16px;
  width: max-content;
  min-width: 100%;
  font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--text);
  white-space: pre;
}
</style>
