<!-- pages/Auth/ForgotPassword.vue -->
<template>
  <div>
    <div class="mb-7">
      <span class="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-400">Account recovery</span>
      <h2 class="mt-2 text-3xl font-black tracking-tight text-white">
        Reset your <span class="text-amber-400">password</span>
      </h2>
      <p class="text-sm text-gray-400 mt-1.5">
        <template v-if="step === 1">
          Enter your phone number and we will send you a verification code by SMS.
        </template>
        <template v-else>
          Enter the verification code sent to <span class="text-white font-semibold">+255 {{ form.phone }}</span> and choose a new password.
        </template>
      </p>
    </div>

    <!-- STEP 1: request code -->
    <form v-if="step === 1" class="space-y-4" @submit.prevent="handleSendCode">
      <AppInput
        v-model="form.phone"
        label="Phone Number"
        placeholder="Enter 9 digit number"
        type="tel"
        required
        :phone="true"
        hint="Enter 9 digits (e.g., 798764567)"
        :error="errors.phone"
      />

      <div v-if="error" class="p-3 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/20 text-[#EF4444] text-sm">
        {{ error }}
      </div>

      <AppButton
        type="submit"
        variant="primary"
        fullWidth
        size="lg"
        :loading="loading"
        loading-text="Sending code..."
        class="mt-2"
      >
        Send verification code
      </AppButton>
    </form>

    <!-- STEP 2: verify code + new password -->
    <form v-else class="space-y-4" @submit.prevent="handleReset">
      <AppInput
        v-model="form.code"
        label="Verification Code"
        placeholder="Enter code"
        type="text"
        inputmode="numeric"
        autocomplete="one-time-code"
        maxlength="8"
        required
        :error="errors.code"
        hint="Check the SMS we sent you"
      />

      <AppInput
        v-model="form.newPassword"
        label="New Password"
        placeholder="Enter new password"
        type="password"
        required
        :error="errors.newPassword"
      />

      <AppInput
        v-model="form.confirmPassword"
        label="Confirm New Password"
        placeholder="Repeat new password"
        type="password"
        required
        :error="errors.confirmPassword"
      />

      <div v-if="error" class="p-3 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/20 text-[#EF4444] text-sm">
        {{ error }}
      </div>
      <div v-if="info" class="p-3 rounded-lg bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] text-sm">
        {{ info }}
      </div>

      <AppButton
        type="submit"
        variant="primary"
        fullWidth
        size="lg"
        :loading="loading"
        loading-text="Resetting password..."
        class="mt-2"
      >
        Reset password
      </AppButton>

      <div class="flex items-center justify-between pt-1">
        <button
          type="button"
          class="text-xs text-gray-400 hover:text-gray-200 transition-colors"
          @click="backToPhone"
        >
          Change phone number
        </button>
        <button
          type="button"
          class="text-xs text-[#F59E0B] hover:text-[#D97706] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          :disabled="resendIn > 0 || loading"
          @click="handleSendCode"
        >
          {{ resendIn > 0 ? `Resend code in ${resendIn}s` : 'Resend code' }}
        </button>
      </div>
    </form>

    <p class="text-center text-sm text-gray-500 mt-6">
      Remembered your password?
      <router-link to="/auth/login" class="text-[#F59E0B] font-semibold hover:text-[#D97706] transition-colors">
        Back to login
      </router-link>
    </p>
  </div>
</template>

<script setup>
import { ref, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth/authStore.js'
import AppInput from '../../components/ui/AppInput.vue'
import AppButton from '../../components/ui/AppButton.vue'

const router = useRouter()
const authStore = useAuthStore()

const step = ref(1)
const loading = ref(false)
const error = ref('')
const info = ref('')
const resendIn = ref(0)
let resendTimer = null

const form = ref({
  phone: '',
  code: '',
  newPassword: '',
  confirmPassword: '',
})
const errors = ref({ phone: '', code: '', newPassword: '', confirmPassword: '' })

const startResendTimer = (seconds = 60) => {
  resendIn.value = seconds
  if (resendTimer) clearInterval(resendTimer)
  resendTimer = setInterval(() => {
    resendIn.value -= 1
    if (resendIn.value <= 0) {
      clearInterval(resendTimer)
      resendTimer = null
      resendIn.value = 0
    }
  }, 1000)
}

onBeforeUnmount(() => {
  if (resendTimer) clearInterval(resendTimer)
})

const validatePhone = (phone) => {
  if (!phone) return 'Phone number is required'
  const cleaned = String(phone).replace(/\D/g, '')
  if (cleaned.length !== 9) return 'Phone number must be exactly 9 digits'
  if (!['6', '7', '4'].includes(cleaned[0])) return 'Phone number must start with 6, 7, or 4'
  return null
}

const formatPhoneForAPI = (phone) => {
  const cleaned = String(phone || '').replace(/\D/g, '')
  if (cleaned.length === 9) return '255' + cleaned
  if (cleaned.length === 12 && cleaned.startsWith('255')) return cleaned
  if (cleaned.startsWith('0') && cleaned.length === 10) return '255' + cleaned.slice(1)
  return cleaned
}

// ---- STEP 1 / RESEND: send OTP ----
const handleSendCode = async () => {
  errors.value = { ...errors.value, phone: '' }
  error.value = ''
  info.value = ''

  const phoneError = validatePhone(form.value.phone)
  if (phoneError) {
    errors.value.phone = phoneError
    return
  }

  loading.value = true
  try {
    const result = await authStore.forgotPassword(formatPhoneForAPI(form.value.phone))
    if (!result.success) {
      error.value = result.message || 'Could not send verification code. Please try again.'
      return
    }
    step.value = 2
    info.value = result.message || 'A verification code has been sent to your phone by SMS.'
    startResendTimer(60)
  } catch (e) {
    error.value = 'An unexpected error occurred. Please try again.'
  } finally {
    loading.value = false
  }
}

// ---- STEP 2: verify code + reset password ----
const handleReset = async () => {
  errors.value = { phone: '', code: '', newPassword: '', confirmPassword: '' }
  error.value = ''
  info.value = ''

  let valid = true
  if (!String(form.value.code || '').trim()) {
    errors.value.code = 'Verification code is required'
    valid = false
  }
  if (!form.value.newPassword) {
    errors.value.newPassword = 'New password is required'
    valid = false
  } else if (form.value.newPassword.length < 4) {
    errors.value.newPassword = 'Password must be at least 4 characters'
    valid = false
  }
  if (form.value.newPassword !== form.value.confirmPassword) {
    errors.value.confirmPassword = 'Passwords do not match'
    valid = false
  }
  if (!valid) return

  loading.value = true
  try {
    const result = await authStore.resetPassword(
      formatPhoneForAPI(form.value.phone),
      form.value.code,
      form.value.newPassword,
      form.value.confirmPassword
    )
    if (!result.success) {
      error.value = result.message || 'Failed to reset password. Please try again.'
      return
    }
    info.value = 'Password reset successfully! Redirecting to login...'
    setTimeout(() => {
      router.replace('/auth/login')
    }, 1500)
  } catch (e) {
    error.value = 'An unexpected error occurred. Please try again.'
  } finally {
    loading.value = false
  }
}

const backToPhone = () => {
  step.value = 1
  error.value = ''
  info.value = ''
  form.value.code = ''
  form.value.newPassword = ''
  form.value.confirmPassword = ''
}
</script>
