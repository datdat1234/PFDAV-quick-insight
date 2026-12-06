<script setup>
import { computed, ref, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { site } from '../data/site.config.js'
import BackButton from '../components/layout/BackButton.vue'
import ProjectHeader from '../components/project/ProjectHeader.vue'
import ProjectResources from '../components/project/ProjectResources.vue'
import CollapsibleSection from '../components/blocks/CollapsibleSection.vue'
import SectionContentRenderer from '../components/blocks/SectionContentRenderer.vue'
import ProjectTocNode from '../components/project/ProjectTocNode.vue'
import { buildSectionOutline } from '../utils/projectOutline.js'
import NotFoundView from './NotFoundView.vue'

const route = useRoute()
const router = useRouter()

const projectIndex = computed(() => site.projects.findIndex((p) => p.slug === route.params.slug))
const project = computed(() => site.projects[projectIndex.value])

const prevProject = computed(() => {
  const idx = projectIndex.value
  return idx > 0 ? site.projects[idx - 1] : null
})
const nextProject = computed(() => {
  const idx = projectIndex.value
  return idx >= 0 && idx < site.projects.length - 1 ? site.projects[idx + 1] : null
})

const sectionRefs = ref({})
const openStates = ref({})
const projectOutline = computed(() => project.value?.sections.map(buildSectionOutline) ?? [])

function outlineHeadings(items) {
  return items
    .filter((item) => item.kind === 'heading')
    .map((item) => ({
      id: item.id,
      title: item.title,
      defaultOpen: true,
      children: outlineHeadings(item.children),
    }))
}

const projectToc = computed(() =>
  projectOutline.value.map((section) => ({
    id: section.id,
    title: section.title,
    defaultOpen: !!section.defaultOpen,
    children: outlineHeadings(section.outline),
  })),
)

function setCollapsibleRef(id, el) {
  if (el) sectionRefs.value[id] = el
  else delete sectionRefs.value[id]
}

function setOpenState(id, isOpen) {
  openStates.value[id] = isOpen
}

function toggleOutlineItem(id) {
  sectionRefs.value[id]?.toggle()
}

function expandAll() {
  Object.values(sectionRefs.value).forEach((comp) => comp?.setOpen(true))
}

function collapseAll() {
  Object.values(sectionRefs.value).forEach((comp) => comp?.setOpen(false))
}

function findOutlinePath(items, id, ancestors = []) {
  for (const item of items) {
    const path = [...ancestors, item.id]
    if (item.id === id) return path
    const childPath = findOutlinePath(item.children ?? item.outline ?? [], id, path)
    if (childPath) return childPath
  }
  return null
}

async function goToSection(id) {
  const path = findOutlinePath(projectOutline.value, id)
  path?.forEach((itemId) => sectionRefs.value[itemId]?.setOpen(true))
  await nextTick()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function goToProject(slug) {
  router.push(`/projects/${slug}`)
}
</script>

<template>
  <div v-if="project" class="project-view">
    <div class="container top-row">
      <BackButton />
    </div>

    <section class="section-band">
      <div class="container">
        <ProjectHeader :project="project" />
      </div>
    </section>

    <section class="section-band alt">
      <div class="container problem-dataset">
        <div class="info-card">
          <h2>Problem</h2>
          <p>{{ project.problem }}</p>
        </div>
        <div class="info-card">
          <h2>Dataset</h2>
          <div v-for="(value, key) in project.dataset" :key="key">
            <p v-if="key !== 'url'">
              <strong>{{ key }}: </strong> 
              <a v-if="key === 'Data source'" :href="project.dataset.url" target="_blank" rel="noopener noreferrer" style="color: var(--text-muted); text-decoration: underline;">
                {{ value }}
              </a>
              <span v-else>{{ value }}</span>
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-band">
      <div class="container">
        <ProjectResources :project="project" />
      </div>
    </section>

    <section class="section-band alt sections-area">
      <div class="container sections-layout">
        <nav class="toc" aria-label="Table of contents">
          <p class="toc-title">On this page</p>
          <ul>
            <ProjectTocNode
              v-for="section in projectToc"
              :key="section.id"
              :item="section"
              :open-states="openStates"
              @navigate="goToSection"
              @toggle="toggleOutlineItem"
            />
          </ul>
        </nav>

        <div class="sections-main">
          <div class="expand-controls">
            <button type="button" @click="expandAll">Expand all</button>
            <button type="button" @click="collapseAll">Collapse all</button>
          </div>

          <div class="sections-list">
            <CollapsibleSection
              v-for="s in projectOutline"
              :key="s.id"
              :ref="(el) => setCollapsibleRef(s.id, el)"
              :id="s.id"
              :title="s.title"
              :default-open="!!s.defaultOpen"
              @open-change="setOpenState(s.id, $event)"
            >
              <SectionContentRenderer
                :items="s.outline"
                :register-collapsible-ref="setCollapsibleRef"
                :on-open-change="setOpenState"
              />
            </CollapsibleSection>
          </div>
        </div>
      </div>
    </section>

    <section class="section-band prev-next-area">
      <div class="container prev-next">
        <button
          v-if="prevProject"
          type="button"
          class="nav-link prev"
          @click="goToProject(prevProject.slug)"
        >
          ← {{ prevProject.title }}
        </button>
        <span v-else></span>
      </div>
      <div class="container bottom-back">
        <BackButton />
      </div>
    </section>
  </div>
  <NotFoundView v-else />
</template>

<style scoped>
.top-row {
  padding-top: 24px;
}

h2 {
  font-size: 1.1rem;
  margin-bottom: 10px;
}

.problem-dataset {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: 768px) {
  .problem-dataset {
    grid-template-columns: 1fr 1fr;
  }
}

.info-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
}

.info-card {
  min-width: 0;
}

.info-card p {
  color: var(--text-muted);
  overflow-wrap: anywhere;
}

.sections-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

@media (min-width: 1024px) {
  .sections-layout {
    grid-template-columns: 150px 1fr;
  }
}

.toc {
  display: none;
}

@media (min-width: 1024px) {
  .toc {
    display: block;
    align-self: start;
    position: sticky;
    top: 88px;
  }
}

.toc-title {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-muted);
  margin-bottom: 10px;
}

.toc > ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0;
}

.sections-main {
  min-width: 0;
}

.expand-controls {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.expand-controls button {
  background: none;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text);
  padding: 8px 14px;
  font-size: 0.85rem;
}

.expand-controls button:hover {
  border-color: var(--accent-2);
}

.sections-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sections-list :deep(.section-panel:not(.open)) {
  display: none;
}

.prev-next {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.nav-link {
  background: none;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text);
  padding: 10px 16px;
  font-size: 0.9rem;
  max-width: 48%;
  text-align: left;
}

.nav-link.next {
  text-align: right;
  margin-left: auto;
}

.nav-link:hover {
  border-color: var(--accent-2);
}

.bottom-back {
  margin-top: 24px;
}
</style>
