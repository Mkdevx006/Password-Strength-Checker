<script setup>
import { computed } from 'vue';
import { t } from '../i18n';

const props = defineProps({
  breakdown: {
    type: Object,
    default: () => ({ length: 0, variety: 0, bonus: 0, deductions: 0 })
  }
});

const items = computed(() => [
  { label: 'Length', value: props.breakdown.length, class: props.breakdown.length > 0 ? 'pos' : '' },
  { label: 'Variety', value: props.breakdown.variety, class: props.breakdown.variety > 0 ? 'pos' : '' },
  { label: 'Bonus', value: props.breakdown.bonus, class: props.breakdown.bonus > 0 ? 'pos' : '' },
  { label: 'Deductions', value: props.breakdown.deductions, class: props.breakdown.deductions < 0 ? 'neg' : '' }
]);
</script>

<template>
  <div class="score-breakdown">
    <div v-for="item in items" :key="item.label" class="breakdown-item">
      <span class="label">{{ item.label }}</span>
      <span :class="['value', item.class]">
        {{ item.value > 0 ? '+' : '' }}{{ item.value }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.score-breakdown {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin-top: 20px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 20px;
  border: 1px solid var(--glass-border);
}

.breakdown-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.label {
  color: var(--text-muted);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.value {
  font-weight: 800;
  font-size: 1.1rem;
  color: var(--text-main);
}

.value.pos { color: var(--very-strong); }
.value.neg { color: var(--very-weak); }
</style>
