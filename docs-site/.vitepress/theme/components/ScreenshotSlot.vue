<script setup lang="ts">
defineProps<{
  title: string
  hint?: string
  file?: string
}>()
</script>

<template>
  <div class="screenshot-slot" role="note">
    <div class="screenshot-slot__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 21h8M12 18v3" />
        <path d="m7 13 3-3 3 3 4-4" />
      </svg>
    </div>
    <div>
      <p class="screenshot-slot__title">{{ title }}</p>
      <p v-if="hint" class="screenshot-slot__hint">{{ hint }}</p>
      <p v-if="file" class="screenshot-slot__file">
        Simpan sebagai <code>docs-site/public/screenshots/{{ file }}</code>
      </p>
    </div>
  </div>
</template>

<style scoped>
.screenshot-slot {
  display: flex;
  gap: 0.9rem;
  align-items: flex-start;
  margin: 1.5rem 0;
  padding: 1rem 1.1rem;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.screenshot-slot__icon {
  flex: none;
  width: 2.1rem;
  height: 2.1rem;
  color: var(--vp-c-text-2);
}

.screenshot-slot__icon svg {
  width: 100%;
  height: 100%;
}

.screenshot-slot__title {
  margin: 0;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.screenshot-slot__hint,
.screenshot-slot__file {
  margin: 0.25rem 0 0;
  font-size: 0.85rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.screenshot-slot__file code {
  font-size: 0.78rem;
}
</style>
