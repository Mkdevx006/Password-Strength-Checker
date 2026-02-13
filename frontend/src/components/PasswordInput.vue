<template>
  <div class="password-input-container" role="region" aria-labelledby="password-input-label">
    <label id="password-input-label" class="sr-only">Password Input</label>
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :type="showPassword ? 'text' : 'password'"
      :placeholder="t('passwordPlaceholder')"
      class="password-input"
      :class="inputClass"
      @focus="$emit('focus')"
      autocomplete="off"
    />
    
    <div v-if="loading" class="loading">Checking password strength...</div>
    <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
    
    <div class="toggle-container">
      <button 
        type="button" 
        @click="togglePasswordVisibility" 
        class="toggle-password"
        :aria-label="showPassword ? t('hidePassword') + ' password' : t('showPassword') + ' password'"
      >
        {{ showPassword ? t('hidePassword') : t('showPassword') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { t } from '../i18n';

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  strength: {
    type: String,
    default: ''
  },
  loading: {
    type: Boolean,
    default: false
  },
  errorMessage: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:modelValue', 'focus']);

const showPassword = ref(false);

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

const inputClass = computed(() => {
  if (!props.strength) return '';
  
  const inputClassMap = {
    'very weak': 'error',
    'weak': 'warning',
    'medium': 'warning',
    'strong': '',
    'very strong': ''
  };
  
  return inputClassMap[props.strength] || '';
});
</script>

<style scoped>
.password-input-container {
  margin-bottom: 30px;
  position: relative;
}

.password-input {
  width: 100%;
  padding: 16px 20px;
  font-size: 1.1rem;
  background: var(--input-bg);
  border: 2px solid var(--input-border);
  border-radius: 16px;
  color: var(--text-main);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.password-input:focus {
  outline: none;
  border-color: var(--primary);
  background: var(--input-bg);
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15);
  transform: translateY(-1px);
}

.password-input.warning {
  border-color: var(--weak);
}

.password-input.error {
  border-color: var(--very-weak);
}

.loading {
  text-align: center;
  padding: 15px;
  color: var(--text-muted);
  font-size: 0.9rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.loading::before {
  content: "";
  width: 14px;
  height: 14px;
  border: 2px solid var(--text-muted);
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-message {
  background: rgba(239, 68, 68, 0.1);
  color: var(--very-weak);
  text-align: center;
  padding: 12px;
  border-radius: 10px;
  margin-top: 15px;
  font-size: 0.9rem;
  font-weight: 600;
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.toggle-container {
  margin-top: 12px;
  display: flex;
  justify-content: flex-end;
}

.toggle-password {
  background: var(--card-bg);
  border: 1px solid var(--glass-border);
  padding: 6px 14px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-muted);
  transition: all 0.2s ease;
  backdrop-filter: blur(4px);
}

.toggle-password:hover {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>