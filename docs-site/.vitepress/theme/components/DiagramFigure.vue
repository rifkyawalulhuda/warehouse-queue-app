<script setup lang="ts">
import { withBase } from 'vitepress'
import { computed } from 'vue'

const props = defineProps<{
  src: string
  alt?: string
  caption?: string
  drawio?: string
  compact?: boolean
}>()

const imageSrc = computed(() => withBase(props.src))
const drawioHref = computed(() => (props.drawio ? withBase(props.drawio) : ''))
</script>

<template>
  <figure class="diagram-figure" :class="{ compact }">
    <a :href="imageSrc" target="_blank" rel="noopener" class="diagram-figure__frame">
      <img :src="imageSrc" :alt="alt || caption || 'Diagram alur'" loading="lazy" />
    </a>
    <figcaption v-if="caption || drawio" class="diagram-figure__caption">
      <span v-if="caption">{{ caption }}</span>
      <span class="diagram-figure__actions">
        <a :href="imageSrc" target="_blank" rel="noopener" class="diagram-figure__source">
          Buka ukuran penuh
        </a>
        <a v-if="drawio" :href="drawioHref" download class="diagram-figure__source">
          Unduh sumber .drawio
        </a>
      </span>
    </figcaption>
  </figure>
</template>

<style scoped>
.diagram-figure {
  margin: 1.75rem 0 2rem;
}

.diagram-figure__frame {
  display: block;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: #ffffff;
  overflow-x: auto;
}

.diagram-figure__frame img {
  display: block;
  width: 100%;
  min-width: 620px;
  height: auto;
  margin: 0 auto;
}

.diagram-figure.compact .diagram-figure__frame img {
  min-width: 0;
}

.diagram-figure__caption {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  justify-content: space-between;
  margin-top: 0.6rem;
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.diagram-figure__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
}

.diagram-figure__source {
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  white-space: nowrap;
}

.diagram-figure__source:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .diagram-figure__frame {
    padding: 0.5rem;
  }

  .diagram-figure__frame img {
    min-width: 520px;
  }
}
</style>
