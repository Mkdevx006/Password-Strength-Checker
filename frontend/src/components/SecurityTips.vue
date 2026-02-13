<script setup>
import { t } from '../i18n';

defineProps({
  tips: {
    type: Array,
    default: () => []
  }
});
</script>

<template>
  <div v-if="tips.length > 0" class="security-tips">
    <div class="tips-header">
      <span class="icon">💡</span>
      <h4>Pro Security Tips</h4>
    </div>
    <ul class="tips-list">
      <li v-for="(tip, index) in tips" :key="index" class="tip-item">
        {{ tip }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.security-tips {
  margin-top: 25px;
  padding: 20px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.05) 100%);
  border-radius: 16px;
  border: 1px solid rgba(99, 102, 241, 0.2);
}

.tips-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.tips-header .icon {
  font-size: 1.2rem;
}

.tips-header h4 {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.tips-list {
  list-style: none;
  padding: 0;
}

.tip-item {
  font-size: 0.9rem;
  color: var(--text-main);
  padding: 6px 0;
  padding-left: 20px;
  position: relative;
  line-height: 1.4;
}

.tip-item::before {
  content: "•";
  position: absolute;
  left: 0;
  color: var(--primary);
  font-weight: bold;
}
</style>
