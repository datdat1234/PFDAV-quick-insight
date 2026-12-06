<script setup>
defineOptions({ name: 'ProjectTocNode' })

const props = defineProps({
  item: { type: Object, required: true },
  depth: { type: Number, default: 0 },
  openStates: { type: Object, required: true },
})

const emit = defineEmits(['navigate', 'toggle'])

function isExpanded(item) {
  return props.openStates[item.id] ?? item.defaultOpen ?? true
}
</script>

<template>
  <li class="toc-item">
    <div class="toc-row" :style="{ '--depth': depth }">
      <button
        v-if="item.children?.length"
        type="button"
        class="toc-toggle"
        :aria-label="`${isExpanded(item) ? 'Collapse' : 'Expand'} ${item.title}`"
        :aria-expanded="isExpanded(item)"
        @click="emit('toggle', item.id)"
      >
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>
      <span v-else class="toc-toggle-placeholder" aria-hidden="true"></span>
      <a :href="`#${item.id}`" @click.prevent="emit('navigate', item.id)">
        {{ item.title }}
      </a>
    </div>
    <ul
      v-if="item.children?.length && isExpanded(item)"
      class="toc-children"
    >
      <ProjectTocNode
        v-for="child in item.children"
        :key="child.id"
        :item="child"
        :depth="depth + 1"
        :open-states="openStates"
        @navigate="emit('navigate', $event)"
        @toggle="emit('toggle', $event)"
      />
    </ul>
  </li>
</template>

<style scoped>
.toc-item {
  min-width: 0;
}

.toc-row {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  padding-left: calc(var(--depth) * 10px);
}

.toc-toggle,
.toc-toggle-placeholder {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 18px;
  width: 18px;
  height: 24px;
}

.toc-toggle {
  padding: 2px;
  border: 0;
  color: var(--text-muted);
  background: none;
}

.toc-toggle svg {
  width: 14px;
  height: 14px;
  stroke-width: 1.8;
  transition: transform var(--dur) var(--ease);
}

.toc-toggle[aria-expanded='false'] svg {
  transform: rotate(-90deg);
}

.toc-row a {
  min-width: 0;
  padding: 3px 0;
  color: var(--text-muted);
  font-size: 0.82rem;
  overflow-wrap: anywhere;
}

.toc-row a:hover {
  color: var(--accent-2);
}

.toc-children {
  display: flex;
  flex-direction: column;
  gap: 3px;
  list-style: none;
  padding: 3px 0 0;
}
</style>
