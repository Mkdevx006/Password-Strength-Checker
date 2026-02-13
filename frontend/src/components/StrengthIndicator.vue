<template>
  <div v-if="password && !loading" class="strength-indicator">
    <div class="strength-bar-container">
      <div class="strength-bar">
        <div 
          class="strength-fill" 
          :class="strengthClass"
          :style="{ width: strengthPercentage + '%' }"
        ></div>
      </div>
      <div class="strength-score">{{ score }}/100</div>
    </div>
    
    <div class="strength-info">
      <div class="strength-label" :class="strengthClass">
        {{ strengthLabel }}
      </div>
      <div v-if="crackTimeEstimate" class="crack-time">
        <span class="crack-time-label">{{ t('estimatedTime') }}</span>
        <span class="crack-time-value">{{ crackTimeEstimate }}</span>
      </div>
    </div>

    <!-- Breach Alert -->
    <div v-if="breachInfo.isBreach" class="breach-alert">
      <span class="breach-icon">⚠️</span>
      <div class="breach-text">
        <strong>Pwned!</strong> This password was found in <strong>{{ breachInfo.count.toLocaleString() }}</strong> data breaches.
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { estimateCrackTime } from '../utils/security.js';
import { t } from '../i18n';

const props = defineProps({
  password: { type: String, default: '' },
  strength: { type: String, default: '' },
  score: { type: Number, default: 0 },
  loading: { type: Boolean, default: false },
  breachInfo: {
    type: Object,
    default: () => ({ isBreach: false, count: 0 })
  }
});

const strengthPercentage = computed(() => {
  return props.score;
});

const strengthLabel = computed(() => {
  if (!props.strength) return '';
  // Translate the strength level
  const keyMap = {
    'very weak': 'veryWeak',
    'weak': 'weak',
    'medium': 'medium',
    'strong': 'strong',
    'very strong': 'veryStrong'
  };
  return t(keyMap[props.strength] || props.strength);
});

const strengthClass = computed(() => {
  if (!props.strength) return '';
  
  const strengthMap = {
    'very weak': 'very-weak-status',
    'weak': 'weak-status',
    'medium': 'medium-status',
    'strong': 'strong-status',
    'very strong': 'very-strong-status'
  };
  
  return strengthMap[props.strength] || '';
});

const crackTimeEstimate = computed(() => {
  if (!props.password) return '';
  return estimateCrackTime(props.password);
});
</script>

<style scoped>
.strength-indicator {
  margin-top: 25px;
  margin-bottom: 20px;
  padding: 20px;
  background: var(--card-bg);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid var(--glass-border);
  box-shadow: 0 10px 30px rgba(0,0,0,0.03);
  transition: transform 0.3s ease;
}

.strength-indicator:hover {
  transform: translateY(-5px);
}

.strength-bar-container {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.strength-bar {
  flex: 1;
  height: 12px;
  background: var(--input-bg);
  border-radius: 20px;
  border: 1px solid var(--glass-border);
  overflow: hidden;
  position: relative;
}

.strength-fill {
  height: 100%;
  width: 0%;
  border-radius: 20px;
  transition: width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  box-shadow: 0 0 15px currentColor;
}

.strength-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  animation: liquidFlow 2s infinite linear;
}

@keyframes liquidFlow {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(200%); }
}

.strength-score {
  font-size: 13px;
  font-weight: 600;
  color: #64748b;
  min-width: 50px;
  text-align: right;
}

.strength-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.strength-label {
  font-weight: 700;
  font-size: 15px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.crack-time {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.crack-time-label {
  font-size: 11px;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.crack-time-value {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}

/* Status Colors */
.very-weak-status { background-color: #ef4444; color: #ef4444; }
.weak-status { background-color: #f59e0b; color: #f59e0b; }
.medium-status { background-color: #facc15; color: #facc15; }
.strong-status { background-color: #22c55e; color: #22c55e; }
.very-strong-status { background-color: #10b981; color: #10b981; }

.strength-fill.very-weak-status { background-color: #ef4444; }
.strength-fill.weak-status { background-color: #f59e0b; }
.strength-fill.medium-status { background-color: #facc15; }
.strength-fill.strong-status { background-color: #22c55e; }
.strength-fill.very-strong-status { background-color: #10b981; }
.breach-alert {
  margin-top: 15px;
  padding: 12px 16px;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  animation: pulseWarning 2s infinite ease-in-out;
}

@keyframes pulseWarning {
  0%, 100% { transform: scale(1); box-shadow: 0 0 0 rgba(239, 68, 68, 0); }
  50% { transform: scale(1.02); box-shadow: 0 0 15px rgba(239, 68, 68, 0.3); }
}

.breach-icon {
  font-size: 1.2rem;
}

.breach-text {
  font-size: 0.85rem;
  color: var(--very-weak);
  line-height: 1.4;
}

.breach-text strong {
  font-weight: 700;
}
</style>
