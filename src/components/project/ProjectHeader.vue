<script setup>
import { computed } from 'vue'
import { site } from '../../data/site.config.js'
import { dataTypeColor } from '../../utils/dataTypeColors.js'
import MemberCard from '../home/MemberCard.vue'

const props = defineProps({
  project: { type: Object, required: true },
})

const author = computed(
  () => site.members.find((m) => m.id === props.project.authorId) ?? site.members[0],
)

const authorRole = computed(
  () => author.value?.roles?.find((r) => r.role === props.project.dataType),
)
</script>

<template>
  <header class="project-header">
    <span class="data-badge" :style="{ borderColor: dataTypeColor(project.dataType), color: dataTypeColor(project.dataType) }">
      {{ project.dataType }}
    </span>
    <h1 v-if="project.pageTitle" class="page-title">{{ project.pageTitle }}</h1>
    <h1 v-else>{{ project.title }}</h1>
    <MemberCard
      v-if="author"
      :key="author.id"
      :member="author"
      :specificRole="authorRole"
    />
  </header>
</template>

<style scoped>
.project-header {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.data-badge {
  align-self: flex-start;
  border: 1px solid;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 0.75rem;
}

h1 {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
}

h1.page-title {
  font-weight: 700;
  overflow-wrap: anywhere;
}

.project-group {
  color: var(--text-muted);
}

.member-list {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  color: var(--text-muted);
  font-size: 0.9rem;
}
</style>
