<template>
  <div class="generator-container" role="region" aria-labelledby="generator-title">
    <h3 id="generator-title">{{ t('generateTitle') }}</h3>
    
    <div class="generated-password-container">
      <input 
        type="text" 
        :value="generatedPassword" 
        readonly 
        class="generated-password"
        :aria-label="t('generateTitle')"
      />
      <button 
        @click="copyToClipboard" 
        class="copy-button"
        :aria-label="copied ? t('copiedButton') : t('copyButton')"
      >
        {{ copied ? t('copiedButton') : t('copyButton') }}
      </button>
    </div>
    
    <div class="generator-options">
      <div class="option-group">
        <label :for="password-length">{{ t('lengthLabel') }}: {{ options.length }}</label>
        <input 
          id="password-length"
          type="range" 
          v-model.number="options.length" 
          min="6" 
          max="50" 
          class="slider"
        />
      </div>
      
      <div class="checkbox-group">
        <label class="checkbox-label">
          <input 
            type="checkbox" 
            v-model="options.includeLowercase" 
            :aria-label="t('lowercaseLabel')"
          />
          {{ t('lowercaseLabel') }}
        </label>
        
        <label class="checkbox-label">
          <input 
            type="checkbox" 
            v-model="options.includeUppercase" 
            :aria-label="t('uppercaseLabel')"
          />
          {{ t('uppercaseLabel') }}
        </label>
        
        <label class="checkbox-label">
          <input 
            type="checkbox" 
            v-model="options.includeNumbers" 
            :aria-label="t('numbersLabel')"
          />
          {{ t('numbersLabel') }}
        </label>
        
        <label class="checkbox-label">
          <input 
            type="checkbox" 
            v-model="options.includeSymbols" 
            :aria-label="t('symbolsLabel')"
          />
          {{ t('symbolsLabel') }}
        </label>
      </div>
      
      <div class="checkbox-group">
        <label class="checkbox-label">
          <input 
            type="checkbox" 
            v-model="options.excludeSimilarChars" 
            :aria-label="t('excludeSimilarLabel')"
          />
          {{ t('excludeSimilarLabel') }}
        </label>
      </div>
    </div>
    
    <button 
      @click="generateNewPassword" 
      class="generate-button"
    >
      {{ t('generateButton') }}
    </button>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { generateSecurePassword } from '../utils/security.js';
import { t } from '../i18n';

const generatedPassword = ref('');
const copied = ref(false);
const options = ref({
  length: 12,
  includeLowercase: true,
  includeUppercase: true,
  includeNumbers: true,
  includeSymbols: true,
  excludeSimilarChars: false
});

const generateNewPassword = () => {
  generatedPassword.value = generateSecurePassword(options.value);
  copied.value = false;
  
  // Save to history
  const history = JSON.parse(localStorage.getItem('password-history') || '[]');
  history.unshift({ password: generatedPassword.value, date: new Date().toISOString() });
  localStorage.setItem('password-history', JSON.stringify(history.slice(0, 10)));
  window.dispatchEvent(new Event('password-generated'));
};

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(generatedPassword.value);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2000);
  } catch (err) {
    console.error('Failed to copy password: ', err);
  }
};

onMounted(() => {
  generateNewPassword();
});

watch(options, () => {
  generateNewPassword();
}, { deep: true });
</script>

<style scoped>
.generator-container {
  margin-top: 35px;
  padding: 24px;
  background: var(--card-bg);
  border-radius: 20px;
  border: 1px solid var(--glass-border);
}

.generator-container h3 {
  margin-bottom: 20px;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-main);
}

.generated-password-container {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.generated-password {
  flex: 1;
  padding: 12px 16px;
  background: var(--input-bg);
  border: 1px solid var(--input-border);
  border-radius: 12px;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  font-size: 1.1rem;
  color: var(--text-main);
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);
}

.copy-button {
  padding: 0 20px;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.copy-button:hover {
  background: var(--primary-hover);
  transform: translateY(-1px);
}

.generator-options {
  margin-bottom: 24px;
  display: grid;
  gap: 20px;
}

.option-group label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-weight: 600;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.slider {
  width: 100%;
  height: 6px;
  background: var(--input-border);
  border-radius: 10px;
  outline: none;
  -webkit-appearance: none;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  background: var(--primary);
  border-radius: 50%;
  cursor: pointer;
  transition: transform 0.1s ease;
}

.checkbox-group {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--input-bg);
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid var(--input-border);
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.checkbox-label:hover {
  border-color: var(--primary);
  background: rgba(99, 102, 241, 0.05);
}

.generate-button {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, var(--primary) 0%, #4f46e5 100%);
  color: white;
  border: none;
  border-radius: 14px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);
  transition: all 0.3s ease;
}

.generate-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(99, 102, 241, 0.3);
}
</style>