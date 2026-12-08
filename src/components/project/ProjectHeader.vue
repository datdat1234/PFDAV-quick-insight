<script setup>
import { site } from '../../data/site.config.js'
import { dataTypeColor } from '../../utils/dataTypeColors.js'
import MemberCard from '../home/MemberCard.vue'

defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <header class="project-header">
    <span class="data-badge" :style="{ borderColor: dataTypeColor(project.dataType), color: dataTypeColor(project.dataType) }">
      {{ project.dataType }}
    </span>
    <h1 v-if="project.pageTitle" class="page-title">{{ project.pageTitle }}</h1>
    <h1 v-else>{{ project.title }}</h1>
    <MemberCard
      :key="site.members[0].id"
      :member="site.members[0]"
      :specificRole="site.members[0].roles.find((r) => r.role === project.dataType)"
      :index="idx"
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
