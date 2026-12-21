<!-- pages/money/deposite/Deposit.vue -->
<template>
  <div class="min-h-screen bg-[#111318] pb-24 text-white">
    <div class="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      
      <!-- Page Header -->
      <div class="mb-6">
        <RouterLink to="/profile" class="mb-4 inline-flex items-center gap-2 rounded-lg text-sm font-medium text-gray-400 transition-colors hover:text-amber-300">
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Back to Profile
        </RouterLink>
        <div class="flex items-center justify-between gap-4">
          <div class="min-w-0">
            <p class="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">Wallet</p>
            <h1 class="text-2xl font-bold tracking-tight text-white sm:text-3xl">Deposit Funds</h1>
            <p class="mt-1 text-sm text-gray-400">Add funds to your account securely via Mobile Money</p>
          </div>
          <div class="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 text-amber-300 sm:flex" aria-hidden="true">
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="3"/>
              <path d="M3 9h18M16 14h2"/>
            </svg>
          </div>
        </div>
      </div>
      

      <!-- Balance Card -->
      <div class="relative mb-5 overflow-hidden rounded-2xl border border-amber-400/20 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-950 p-5 shadow-xl shadow-black/20 sm:p-6">
        <div class="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-amber-500/10 blur-3xl"></div>
        <div class="relative flex items-center justify-between gap-4">
          <div>
            <p class="text-xs font-medium text-gray-400">Available Balance</p>
            <div class="mt-1 flex items-baseline gap-2">
              <p class="text-3xl font-bold tracking-tight text-white tabular-nums">{{ formattedBalance }}</p>
              <span class="text-xs font-semibold uppercase tracking-wide text-amber-300">TSh</span>
            </div>
          </div>
          <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-700 bg-gray-800/80 text-amber-300">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H20v14H5.5A2.5 2.5 0 0 1 3 16.5v-9Z"/>
              <path d="M3 8h17M16 13h4"/>
              <circle cx="16" cy="13" r=".5" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Deposit Form -->
      <div class="space-y-5">
        <div class="flex-1 rounded-2xl border border-gray-800 bg-gray-900/90 p-5 shadow-xl shadow-black/10 sm:p-6">
          <div class="mb-5 flex items-center gap-3">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <div>
              <h2 class="text-base font-semibold text-white sm:text-lg">Deposit Amount</h2>
              <p class="mt-0.5 text-xs text-gray-400">Choose how much you want to add</p>
            </div>
          </div>

          <div class="mb-5">
            <p class="mb-2.5 text-sm font-medium text-gray-300">Select payment method</p>
            <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-3" role="radiogroup" aria-label="Payment method">
              <label class="relative cursor-pointer">
                <input class="peer sr-only" type="radio" name="deposit-payment-method-ui" value="voda">
                <span class="flex min-h-14 items-center gap-2.5 rounded-xl border border-gray-700 bg-gray-950/70 px-3 py-2 pr-8 transition-all peer-checked:border-amber-400/70 peer-checked:bg-amber-400/10 peer-checked:ring-1 peer-checked:ring-amber-400/30 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-amber-400">
                  <span class="flex h-9 w-14 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white p-1" aria-hidden="true">
                    <img :src="vodacomLogo" alt="" class="max-h-full max-w-full object-contain">
                  </span>
                  <span class="min-w-0 flex-1 truncate text-sm font-semibold text-gray-200">Voda</span>
                </span>
                <svg class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-300 opacity-0 transition-opacity peer-checked:opacity-100" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0l-3-3a1 1 0 1 1 1.4-1.4L9 11.6l6.3-6.3a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/>
                </svg>
              </label>

              <label class="relative cursor-pointer">
                <input class="peer sr-only" type="radio" name="deposit-payment-method-ui" value="airtel">
                <span class="flex min-h-14 items-center gap-2.5 rounded-xl border border-gray-700 bg-gray-950/70 px-3 py-2 pr-8 transition-all peer-checked:border-amber-400/70 peer-checked:bg-amber-400/10 peer-checked:ring-1 peer-checked:ring-amber-400/30 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-amber-400">
                  <span class="flex h-9 w-14 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white p-1" aria-hidden="true">
                    <img :src="airtelLogo" alt="" class="max-h-full max-w-full object-contain">
                  </span>
                  <span class="min-w-0 flex-1 truncate text-sm font-semibold text-gray-200">Airtel</span>
                </span>
                <svg class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-300 opacity-0 transition-opacity peer-checked:opacity-100" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0l-3-3a1 1 0 1 1 1.4-1.4L9 11.6l6.3-6.3a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/>
                </svg>
              </label>

              <label class="relative cursor-pointer">
                <input class="peer sr-only" type="radio" name="deposit-payment-method-ui" value="mix-by-yas">
                <span class="flex min-h-14 items-center gap-2.5 rounded-xl border border-gray-700 bg-gray-950/70 px-3 py-2 pr-8 transition-all peer-checked:border-amber-400/70 peer-checked:bg-amber-400/10 peer-checked:ring-1 peer-checked:ring-amber-400/30 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-amber-400">
                  <span class="flex h-9 w-14 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white p-1" aria-hidden="true">
                    <img :src="mixxLogo" alt="" class="max-h-full max-w-full object-contain">
                  </span>
                  <span class="min-w-0 flex-1 truncate text-xs font-semibold text-gray-200">Mix by Yas</span>
                </span>
                <svg class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-300 opacity-0 transition-opacity peer-checked:opacity-100" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0l-3-3a1 1 0 1 1 1.4-1.4L9 11.6l6.3-6.3a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/>
                </svg>
              </label>

              <label class="relative cursor-pointer">
                <input class="peer sr-only" type="radio" name="deposit-payment-method-ui" value="halotel">
                <span class="flex min-h-14 items-center gap-2.5 rounded-xl border border-gray-700 bg-gray-950/70 px-3 py-2 pr-8 transition-all peer-checked:border-amber-400/70 peer-checked:bg-amber-400/10 peer-checked:ring-1 peer-checked:ring-amber-400/30 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-amber-400">
                  <span class="flex h-9 w-14 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white p-1" aria-hidden="true">
                    <img :src="halotelLogo" alt="" class="max-h-full max-w-full object-contain">
                  </span>
                  <span class="min-w-0 flex-1 truncate text-sm font-semibold text-gray-200">Halotel</span>
                </span>
                <svg class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-300 opacity-0 transition-opacity peer-checked:opacity-100" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0l-3-3a1 1 0 1 1 1.4-1.4L9 11.6l6.3-6.3a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/>
                </svg>
              </label>

              <label class="relative cursor-pointer">
                <input class="peer sr-only" type="radio" name="deposit-payment-method-ui" value="ttcl">
                <span class="flex min-h-14 items-center gap-2.5 rounded-xl border border-gray-700 bg-gray-950/70 px-3 py-2 pr-8 transition-all peer-checked:border-amber-400/70 peer-checked:bg-amber-400/10 peer-checked:ring-1 peer-checked:ring-amber-400/30 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-amber-400">
                  <span class="flex h-9 w-14 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white p-1" aria-hidden="true">
                    <img :src="ttclLogo" alt="" class="max-h-full max-w-full object-contain">
                  </span>
                  <span class="min-w-0 flex-1 truncate text-sm font-semibold text-gray-200">TTCL</span>
                </span>
                <svg class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-300 opacity-0 transition-opacity peer-checked:opacity-100" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0l-3-3a1 1 0 1 1 1.4-1.4L9 11.6l6.3-6.3a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/>
                </svg>
              </label>
            </div>
            <p class="mt-2 text-[11px] text-gray-500">Method selection is for display only and does not change the current deposit flow.</p>
          </div>
          
          <form @submit.prevent="handleDeposit" class="space-y-4">
            <!-- Amount Input -->
            <div>
              <label for="deposit-amount" class="mb-2 block text-sm font-medium text-gray-300">Amount (TSh)</label>
              <div class="group relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-400 transition-colors group-focus-within:text-amber-300">TSh</span>
                <input
                  id="deposit-amount"
                  v-model.number="depositAmount"
                  type="number"
                  :min="MINIMUM_DEPOSIT"
                  step="100"
                  placeholder="0"
                  class="w-full rounded-xl border border-gray-700 bg-gray-950 py-3.5 pl-12 pr-4 text-lg font-semibold text-white placeholder:text-gray-600 transition-all focus:border-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-400/10"
                  required
                />
              </div>
              <p class="mt-2 flex items-center gap-1.5 text-xs text-gray-400">
                <svg class="h-3.5 w-3.5 shrink-0 text-amber-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M18 10A8 8 0 1 1 2 10a8 8 0 0 1 16 0Zm-9-3a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm1 2a1 1 0 0 0-1 1v3a1 1 0 1 0 2 0v-3a1 1 0 0 0-1-1Z" clip-rule="evenodd"/>
                </svg>
                Minimum deposit: TSh {{ MINIMUM_DEPOSIT.toLocaleString() }}.00
              </p>
            </div>

            <!-- Deposit Button -->
            <button
              id="deposit-submit"
              type="submit"
              class="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-3.5 font-bold text-gray-950 shadow-lg shadow-amber-500/15 transition-all duration-200 hover:-translate-y-0.5 hover:from-amber-400 hover:to-amber-300 hover:shadow-amber-500/25 disabled:translate-y-0 disabled:cursor-not-allowed disabled:from-gray-700 disabled:to-gray-700 disabled:text-gray-400 disabled:shadow-none"
              :disabled="isProcessing || !depositAmount || depositAmount < MINIMUM_DEPOSIT"
            >
              <template v-if="!isProcessing">
                Deposit TSh {{ depositAmount.toLocaleString() || '0' }}
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6"/>
                </svg>
              </template>
              <template v-else>
                <span class="flex items-center justify-center gap-2">
                  <svg class="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-opacity="0.25"/>
                    <path d="M12 2a10 10 0 0110 10" stroke="currentColor" stroke-linecap="round"/>
                  </svg>
                  Processing...
                </span>
              </template>
            </button>

            <!-- Info Message -->
            <div class="rounded-xl border border-gray-800 bg-gray-950/70 p-3.5" role="note">
              <div class="flex items-start gap-2.5">
                <svg class="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <p class="text-gray-400 text-xs">
                  You will receive a mobile money prompt on your phone to enter your PIN. Once confirmed, funds are added to your account. Minimum deposit: TSh {{ MINIMUM_DEPOSIT.toLocaleString() }}.00
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>

      <!-- Success Modal -->
      <div v-if="showSuccessModal" class="fixed inset-0 z-50 flex items-center justify-center px-4">
        <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" @click="closeSuccessModal"></div>
        <div class="relative bg-gray-800 border border-amber-500/20 rounded-2xl p-8 w-full max-w-md shadow-2xl shadow-amber-500/5 animate-fadeIn">
          <div class="text-center">
            <div class="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-10 h-10 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-100 mb-2">Deposit Successful!</h3>
            <p class="text-gray-400 text-sm mb-4">
              Funds have been added to your account
            </p>
            <p class="text-gray-500 text-xs mb-4">
              Amount: TSh {{ lastDepositAmount.toLocaleString() }}
            </p>
            <div class="bg-gray-900 border border-gray-700 rounded-xl p-4 mb-6">
              <p class="text-gray-400 text-xs">New Balance</p>
              <p class="text-gray-100 font-bold text-lg">{{ formattedBalance }}</p>
            </div>
            <button
              @click="closeSuccessModal"
              class="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold rounded-xl transition-all duration-200"
            >
              Done
            </button>
          </div>
        </div>
      </div>

      <!-- Pending Modal -->
      <div v-if="showPendingModal" class="fixed inset-0 z-50 flex items-center justify-center px-4">
        <div class="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
        <div class="relative bg-gray-800 border border-yellow-500/20 rounded-2xl p-8 w-full max-w-md shadow-2xl shadow-yellow-500/5 animate-fadeIn">
          <div class="text-center">
            <div class="w-20 h-20 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-10 h-10 text-yellow-400 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-opacity="0.25"/>
                <path d="M12 2a10 10 0 0110 10" stroke="currentColor" stroke-linecap="round"/>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-100 mb-2">Awaiting Payment</h3>
            <p class="text-gray-400 text-sm mb-4">
              Please check your phone for the mobile money prompt and enter your PIN
            </p>
            <p class="text-gray-500 text-xs mb-4">
              Amount: TSh {{ lastDepositAmount.toLocaleString() }}
            </p>
            <p v-if="pendingStatusNote" class="text-gray-500 text-xs mb-4">{{ pendingStatusNote }}</p>

            <button
              @click="closePendingModal"
              class="w-full py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-xl transition-all duration-200"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      <!-- Error Modal -->
      <div v-if="showErrorModal" class="fixed inset-0 z-50 flex items-center justify-center px-4">
        <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" @click="closeErrorModal"></div>
        <div class="relative bg-gray-800 border border-red-500/20 rounded-2xl p-8 w-full max-w-md shadow-2xl">
          <div class="text-center">
            <div class="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-10 h-10 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-100 mb-2">Deposit Failed</h3>
            <p class="text-gray-400 text-sm mb-4">{{ errorMessage }}</p>
            <button
              @click="closeErrorModal"
              class="w-full py-3 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white font-semibold rounded-xl transition-all duration-200"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import vodacomLogo from '../../../assets/payments_logo/vodacom-com-brandmark.svg'
import airtelLogo from '../../../assets/payments_logo/airtel-in-brandmark.svg'
import mixxLogo from '../../../assets/payments_logo/mixx-co-tz-logo.png'
import halotelLogo from '../../../assets/payments_logo/halotel-co-tz-logo.png'
import ttclLogo from '../../../assets/payments_logo/ttcl-co-tz-logo.png'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../../stores/auth/authStore'
import DepositService from '../../../services/deposit/deposit.service'
import SettingsService from '../../../services/settings/settings.service'

const router = useRouter()
const authStore = useAuthStore()

// CONFIG (default; inasasishwa kutoka system settings zilizowekwa na admin)
const DEFAULT_MINIMUM_DEPOSIT = 78000
const MINIMUM_DEPOSIT = ref(DEFAULT_MINIMUM_DEPOSIT)

const loadMinimumDeposit = async () => {
  const result = await SettingsService.getMinimumDeposit()
  const value = Number(result?.data?.minimum_deposit)
  if (result?.success && Number.isFinite(value) && value > 0) {
    MINIMUM_DEPOSIT.value = value
  }
}

// State
const depositAmount = ref(0)
const isProcessing = ref(false)
const showSuccessModal = ref(false)
const showErrorModal = ref(false)
const showPendingModal = ref(false)
const lastDepositAmount = ref(0)
const errorMessage = ref('')
const pendingStatusNote = ref('')

// Computed
const balance = computed(() => authStore.userBalance)
const formattedBalance = computed(() => {
  return new Intl.NumberFormat('en-TZ', { 
    minimumFractionDigits: 2,
    maximumFractionDigits: 2 
  }).format(balance.value || 0)
})

// Methods
const handleDeposit = async () => {
  if (!depositAmount.value || depositAmount.value < MINIMUM_DEPOSIT.value) {
    errorMessage.value = `Minimum deposit is TSh ${MINIMUM_DEPOSIT.value.toLocaleString()}.00`
    showErrorModal.value = true
    return
  }
  
  if (!authStore.isLoggedIn) {
    router.push('/login')
    return
  }
  
  isProcessing.value = true
  
  try {
    lastDepositAmount.value = depositAmount.value

    const result = await DepositService.requestDeposit({
      amount: depositAmount.value,
      phone_number: authStore.userPhone || authStore.user?.phone_number || ''
    })
    
    if (result.success) {
      trackedTransactionId = result.data?.transaction_id || result.data?.order_id || ''
      showPendingModal.value = true
      pendingStatusNote.value = '⏳ Sending payment prompt to your phone...'
      depositAmount.value = 0
      startStatusPolling()
    } else {
      throw new Error(result.message || 'Deposit failed')
    }
    
  } catch (error) {
    console.error('Deposit failed:', error)
    errorMessage.value = error.message || 'Deposit failed. Please try again.'
    showErrorModal.value = true
  } finally {
    isProcessing.value = false
  }
}

let statusTimer = null
let trackedTransactionId = ''

const startStatusPolling = () => {
  stopStatusPolling()
  checkDepositStatus()
  statusTimer = setInterval(checkDepositStatus, 5000)
}

const stopStatusPolling = () => {
  if (statusTimer) {
    clearInterval(statusTimer)
    statusTimer = null
  }
}

const checkDepositStatus = async () => {
  if (!trackedTransactionId) return
  try {
    const result = await DepositService.getDepositStatus(trackedTransactionId)
    const status = result.data?.status || ''

    if (status === 'completed') {
      pendingStatusNote.value = '✅ Payment successful!'
      showPendingModal.value = false
      showSuccessModal.value = true
      authStore.fetchUserBalance()
      stopStatusPolling()
    } else if (status === 'failed') {
      stopStatusPolling()
      showPendingModal.value = false
      errorMessage.value = 'Payment failed. Please try again.'
      showErrorModal.value = true
      trackedTransactionId = ''
    } else {
      pendingStatusNote.value = '⏳ Please confirm payment with PIN...'
    }
  } catch (error) {
    // keep waiting silently
  }
}

const closeSuccessModal = () => {
  showSuccessModal.value = false
  trackedTransactionId = ''
  authStore.fetchUserBalance()
}

const closeErrorModal = () => {
  showErrorModal.value = false
  errorMessage.value = ''
  trackedTransactionId = ''
}

const closePendingModal = () => {
  showPendingModal.value = false
  stopStatusPolling()
}

// Lifecycle
onMounted(async () => {
  loadMinimumDeposit()
  if (authStore.isLoggedIn) {
    authStore.fetchUserBalance()
  }
})

onBeforeUnmount(() => {
  stopStatusPolling()
})
</script>

<style scoped>
 :global(html[data-theme="light"]) #deposit-submit {
  background-image: linear-gradient(to right, #f59e0b, #fbbf24) !important;
  color: #111827 !important;
}

:global(html[data-theme="light"]) #deposit-submit:disabled {
  background-image: linear-gradient(to right, #fde68a, #fef3c7) !important;
  border: 1px solid #f59e0b;
  color: #78350f !important;
  opacity: 0.9;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-out;
}

input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}
</style>