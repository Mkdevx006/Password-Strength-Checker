<template>
  <div class="bg-blobs">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
  </div>
  <div class="container" :key="renderKey">
    <div class="app-controls">
      <button @click="toggleLanguage" class="control-btn" aria-label="Switch Language">
        {{ currentLang === 'en' ? 'HI' : 'EN' }}
      </button>
      <button @click="toggleTheme" class="control-btn" :aria-label="theme === 'dark' ? t('lightMode') : t('darkMode')">
        {{ theme === 'dark' ? '☀️' : '🌙' }}
      </button>
    </div>

    <div class="header" role="banner">
      <h1>{{ t('title') }}</h1>
      <p>{{ t('description') }}</p>
    </div>
    
    <PasswordInput
      v-model="password"
      :strength="strength"
      :loading="loading"
      :errorMessage="errorMessage"
      @focus="showSuggestions = true"
      @input="checkPasswordStrength"
      @keyup="checkPasswordStrength"
    />
    
    <StrengthIndicator
      :password="password"
      :strength="strength"
      :score="score"
      :loading="loading"
      :breachInfo="breachInfo"
    />

    <div v-if="breadkdownData" class="advanced-section">
      <button @click="showBreakdown = !showBreakdown" class="text-btn">
        {{ showBreakdown ? 'Hide Breakdown' : 'Show Breakdown' }}
      </button>
      <ScoreBreakdown v-if="showBreakdown" :breakdown="breadkdownData" />
    </div>
    
    <div v-if="showSuggestions && suggestions.length > 0" class="suggestions">
      <h3>{{ t('improvementSuggestions') }}</h3>
      <ul>
        <li v-for="(suggestion, index) in suggestions" :key="index">
          {{ suggestion }}
        </li>
      </ul>
    </div>

    <SecurityTips :tips="tips" />
    <PasswordGenerator />
    <PasswordHistory />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { checkPassword, checkPasswordBreach } from './services/api';
import PasswordGenerator from './components/PasswordGenerator.vue';
import StrengthIndicator from './components/StrengthIndicator.vue';
import PasswordInput from './components/PasswordInput.vue';
import ScoreBreakdown from './components/ScoreBreakdown.vue';
import SecurityTips from './components/SecurityTips.vue';
import PasswordHistory from './components/PasswordHistory.vue';
import { t, setLanguage, getCurrentLanguage } from './i18n';

const password = ref('');
const strength = ref('');
const score = ref(0);
const suggestions = ref([]);
const tips = ref([]);
const breadkdownData = ref(null);
const breachInfo = ref({ isBreach: false, count: 0 });
const loading = ref(false);
const errorMessage = ref('');
const showSuggestions = ref(true);
const showBreakdown = ref(false);

const theme = ref(localStorage.getItem('theme') || 'light');
const currentLang = ref(getCurrentLanguage());
const renderKey = ref(0);

let breachTimeout = null;

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme.value);
  localStorage.setItem('theme', theme.value);
};

const toggleLanguage = () => {
  const nextLang = currentLang.value === 'en' ? 'hi' : 'en';
  setLanguage(nextLang);
  currentLang.value = nextLang;
  renderKey.value++;
};

onMounted(() => {
  document.documentElement.setAttribute('data-theme', theme.value);
});

const checkBreach = async (val) => {
  if (!val) return;
  const res = await checkPasswordBreach(val);
  if (res.success) {
    breachInfo.value = { isBreach: res.isBreach, count: res.breachCount };
  }
};

const checkPasswordStrength = async () => {
  if (!password.value.trim()) {
    strength.value = '';
    score.value = 0;
    suggestions.value = [];
    tips.value = [];
    breadkdownData.value = null;
    breachInfo.value = { isBreach: false, count: 0 };
    errorMessage.value = '';
    return;
  }

  loading.value = true;
  errorMessage.value = '';

  try {
    const response = await checkPassword(password.value);
    if (response.success) {
      strength.value = response.strength;
      score.value = response.score;
      suggestions.value = response.suggestions || [];
      tips.value = response.tips || [];
      breadkdownData.value = response.breakdown;
      
      clearTimeout(breachTimeout);
      breachTimeout = setTimeout(() => checkBreach(password.value), 800);
    } else {
      errorMessage.value = response.error || 'An error occurred';
    }
  } catch (error) {
    console.error('Error checking password:', error);
    errorMessage.value = 'Failed to check password strength';
  } finally {
    loading.value = false;
  }
};
</script>
