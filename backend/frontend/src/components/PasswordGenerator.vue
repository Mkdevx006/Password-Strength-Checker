<template>
  <div class="generator-container">
    <h3>Generate Secure Password</h3>
    
    <div class="generated-password-container">
      <input 
        type="text" 
        :value="generatedPassword" 
        readonly 
        class="generated-password"
        aria-label="Generated password"
      />
      <button 
        @click="copyToClipboard" 
        class="copy-button"
        :aria-label="copied ? 'Copied!' : 'Copy password'"
      >
        {{ copied ? '✓ Copied!' : 'Copy' }}
      </button>
    </div>
    
    <div class="generator-options">
      <div class="option-group">
        <label for="password-length">Length: {{ options.length }}</label>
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
            aria-label="Include lowercase letters"
          />
          Lowercase (a-z)
        </label>
        
        <label class="checkbox-label">
          <input 
            type="checkbox" 
            v-model="options.includeUppercase" 
            aria-label="Include uppercase letters"
          />
          Uppercase (A-Z)
        </label>
        
        <label class="checkbox-label">
          <input 
            type="checkbox" 
            v-model="options.includeNumbers" 
            aria-label="Include numbers"
          />
          Numbers (0-9)
        </label>
        
        <label class="checkbox-label">
          <input 
            type="checkbox" 
            v-model="options.includeSymbols" 
            aria-label="Include symbols"
          />
          Symbols (!@#$%^&*)
        </label>
      </div>
      
      <div class="checkbox-group">
        <label class="checkbox-label">
          <input 
            type="checkbox" 
            v-model="options.excludeSimilarChars" 
            aria-label="Exclude similar characters"
          />
          Exclude similar chars (i, l, o, 0, 1)
        </label>
      </div>
    </div>
    
    <button 
      @click="generateNewPassword" 
      class="generate-button"
    >
      Generate New Password
    </button>
  </div>
</template>

<script>
import { generateSecurePassword } from '../utils/security';

export default {
  name: 'PasswordGenerator',
  data() {
    return {
      generatedPassword: '',
      copied: false,
      options: {
        length: 12,
        includeLowercase: true,
        includeUppercase: true,
        includeNumbers: true,
        includeSymbols: true,
        excludeSimilarChars: false
      }
    };
  },
  mounted() {
    this.generateNewPassword();
  },
  watch: {
    options: {
      handler() {
        this.generateNewPassword();
      },
      deep: true
    }
  },
  methods: {
    generateNewPassword() {
      this.generatedPassword = generateSecurePassword(this.options);
      this.copied = false;
    },
    async copyToClipboard() {
      try {
        await navigator.clipboard.writeText(this.generatedPassword);
        this.copied = true;
        setTimeout(() => {
          this.copied = false;
        }, 2000);
      } catch (err) {
        console.error('Failed to copy password: ', err);
      }
    }
  }
};
</script>

<style scoped>
.generator-container {
  margin-top: 30px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.generator-container h3 {
  margin-bottom: 15px;
  color: #2c3e50;
}

.generated-password-container {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.generated-password {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-family: monospace;
  background-color: #fff;
}

.copy-button {
  padding: 10px 15px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.copy-button:hover {
  background-color: #2980b9;
}

.generator-options {
  margin-bottom: 15px;
}

.option-group {
  margin-bottom: 15px;
}

.option-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

.slider {
  width: 100%;
}

.checkbox-group {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 10px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
}

.generate-button {
  width: 100%;
  padding: 12px;
  background-color: #2ecc71;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.generate-button:hover {
  background-color: #27ae60;
}
</style>