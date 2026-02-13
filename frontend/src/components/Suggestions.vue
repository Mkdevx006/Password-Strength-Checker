<template>
  <div v-if="showSuggestions && suggestions.length > 0" class="suggestions">
    <h3>{{ t('improvementSuggestions') }}</h3>
    <ul>
      <li v-for="(suggestion, index) in suggestions" :key="index">
        {{ suggestion }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { t } from '../i18n';

defineProps({
  suggestions: {
    type: Array,
    default: () => []
  },
  showSuggestions: {
    type: Boolean,
    default: true
  }
});
</script>

<style scoped>
.suggestions {
  margin-top: 25px;
  padding: 20px;
  background: var(--card-bg);
  border-radius: 16px;
  border-left: 4px solid var(--primary);
  backdrop-filter: blur(8px);
  animation: slideIn 0.4s easeOut;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
}

.suggestions h3 {
  margin-bottom: 12px;
  color: var(--text-main);
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.suggestions ul {
  list-style-type: none;
}

.suggestions li {
  padding: 8px 0;
  color: var(--text-muted);
  font-size: 0.95rem;
  position: relative;
  padding-left: 24px;
  transition: color 0.2s ease;
}

.suggestions li:hover {
  color: var(--text-main);
}

.suggestions li:before {
  content: "→";
  position: absolute;
  left: 0;
  color: var(--primary);
  font-weight: 700;
}
</style>