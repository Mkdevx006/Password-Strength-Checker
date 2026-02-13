<script setup>
import { ref, onMounted } from 'vue';
import { t } from '../i18n';

const history = ref([]);

const loadHistory = () => {
  const saved = localStorage.getItem('password-history');
  if (saved) {
    history.value = JSON.parse(saved);
  }
};

const clearHistory = () => {
  localStorage.removeItem('password-history');
  history.value = [];
};

const copyToClipboard = async (pwd) => {
  await navigator.clipboard.writeText(pwd);
};

onMounted(() => {
  loadHistory();
  // Listen for updates from PasswordGenerator
  window.addEventListener('password-generated', loadHistory);
});

defineExpose({ loadHistory });
</script>

<template>
  <div class="history-container">
    <div class="history-header">
      <h4>Recent History</h4>
      <button v-if="history.length > 0" @click="clearHistory" class="clear-btn">Clear</button>
    </div>
    <div v-if="history.length === 0" class="empty-state">No passwords generated yet.</div>
    <ul class="history-list">
      <li v-for="(item, index) in history.slice(0, 5)" :key="index" class="history-item">
        <span class="pwd">{{ item.password }}</span>
        <button @click="copyToClipboard(item.password)" class="copy-small">Copy</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.history-container {
  margin-top: 30px;
  padding: 24px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 24px;
  border: 1px solid var(--glass-border);
  transition: all 0.3s ease;
}

.history-container:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: var(--primary);
}

.history-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  background: var(--input-bg);
  border-radius: 12px;
  margin-bottom: 10px;
  border: 1px solid var(--input-border);
  transition: all 0.3s ease;
}

.pwd {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  color: var(--text-main);
  filter: blur(4px);
  transition: filter 0.3s ease;
}

.history-item:hover .pwd {
  filter: blur(0);
}

.history-item:hover {
  transform: scale(1.02);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.copy-small {
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
}
</style>
