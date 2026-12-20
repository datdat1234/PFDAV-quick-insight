<script setup>
import CollapsibleSection from './CollapsibleSection.vue'
import SectionRenderer from './SectionRenderer.vue'

defineOptions({ name: 'SectionContentRenderer' })

defineProps({
  items: { type: Array, required: true },
  registerCollapsibleRef: { type: Function, required: true },
  onOpenChange: { type: Function, required: true },
})
</script>

<template>
  <div class="section-content-renderer">
    <template v-for="item in items" :key="item.id ?? item.key">
      <CollapsibleSection
        v-if="item.kind === 'heading'"
        :ref="(el) => registerCollapsibleRef(item.id, el)"
        :id="item.id"
        :title="item.title"
        :default-open="false"
        :heading-level="Math.min(Math.max(item.level + 1, 4), 6)"
        :content-level="Math.min(item.level, 6)"
        @open-change="onOpenChange(item.id, $event)"
      >
        <SectionContentRenderer
          :items="item.children"
          :register-collapsible-ref="registerCollapsibleRef"
          :on-open-change="onOpenChange"
        />
      </CollapsibleSection>
      <SectionRenderer v-else :blocks="[item.block]" />
    </template>
  </div>
</template>

<style scoped>
.section-content-renderer {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
