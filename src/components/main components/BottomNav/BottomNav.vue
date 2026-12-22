<!-- BottomNav.vue -->
<template>
  <!-- Loading State -->
  <BottomNavSkeleton v-if="isLoading" />
  
  <!-- Actual Content -->
  <template v-else>
    <nav
      class="fixed bottom-0 left-0 right-0 z-40 lg:hidden safe-area-pb transition-transform duration-300 ease-in-out"
      :class="{ 'translate-y-full pointer-events-none': isHidden }"
      :aria-hidden="isHidden"
      :inert="isHidden"
    >
      <div class="relative bg-gray-800 border-t border-gray-700">

        <div class="flex items-end justify-around h-[64px] px-1">

          <!-- HOME -->
          <RouterLink
            to="/"
            class="group relative flex flex-col items-center justify-center gap-1 flex-1 h-full pt-2.5 pb-2"
          >
            <span v-if="isActive('/')" class="active-tab-bulb" />
            <span v-if="isActive('/')" class="active-tab-indicator" />
            <div class="relative w-[21px] h-[21px] transition-all duration-300" :class="isActive('/') ? 'scale-110' : 'group-hover:scale-105 group-active:scale-95'">
              <svg class="w-full h-full" viewBox="0 0 24 24" fill="none" :stroke="isActive('/') ? '#FFFFFF' : 'rgba(255,255,255,0.45)'" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <span class="relative text-[10px] leading-none tracking-[0.01em] transition-colors duration-300" :class="isActive('/') ? 'text-[#F2EFE9] font-semibold' : 'text-[#9CA3AF] font-medium'">
              Home
            </span>
          </RouterLink>

          <!-- SPORTS -->
          <RouterLink
            to="/sports"
            class="group relative flex flex-col items-center justify-center gap-1 flex-1 h-full pt-2.5 pb-2"
          >
            <span v-if="isActive('/sports')" class="active-tab-bulb" />
            <span v-if="isActive('/sports')" class="active-tab-indicator" />
            <div class="relative w-[21px] h-[21px] transition-all duration-300" :class="isActive('/sports') ? 'scale-110' : 'group-hover:scale-105 group-active:scale-95'">
              <svg class="w-full h-full" viewBox="0 0 24 24" fill="none" :stroke="isActive('/sports') ? '#FFFFFF' : 'rgba(255,255,255,0.45)'" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9.5"/>
                <path d="M4.9 4.9l4.3 4.3M14.8 14.8l4.3 4.3M4.9 19.1l4.3-4.3M14.8 9.2l4.3-4.3"/>
              </svg>
            </div>
            <span class="relative text-[10px] leading-none tracking-[0.01em] transition-colors duration-300" :class="isActive('/sports') ? 'text-[#F2EFE9] font-semibold' : 'text-[#9CA3AF] font-medium'">
              Sports
            </span>
          </RouterLink>

          <!-- BET SLIP -->
          <div class="relative flex-1 flex justify-center">
            <button
              class="group absolute -top-15 flex flex-col items-center justify-center w-[60px] h-[60px] rounded-full transition-all duration-300 ease-out active:scale-95"
              :class="betSlipCount > 0 ? 'fab-active' : 'fab-idle'"
              @click="$emit('toggle-betslip')"
              aria-label="Open bet slip"
            >
              <span class="absolute inset-0 rounded-full" :class="betSlipCount > 0 ? 'rim-active' : 'rim-idle'" />
              <span v-if="betSlipCount > 0" class="absolute inset-0 rounded-full pulse-ring" />
              <span
                class="relative w-[52px] h-[52px] rounded-full flex flex-col items-center justify-center gap-0.5 transition-colors duration-300"
                :class="betSlipCount > 0 ? 'chip-active' : 'chip-idle'"
              >
                <svg class="w-[19px] h-[19px] transition-transform duration-300 group-active:scale-90" viewBox="0 0 24 24" fill="none" :stroke="betSlipCount > 0 ? '#FFFFFF' : 'rgba(255,255,255,0.7)'" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
                  <rect x="9" y="3" width="6" height="4" rx="2"/>
                  <path d="M9 12h6M9 16h4"/>
                </svg>
                <span
                  class="text-[8.5px] font-semibold tracking-[0.12em] uppercase leading-none"
                  :class="betSlipCount > 0 ? 'text-white' : 'text-white/70'"
                >Slip</span>
              </span>
              <span
                v-if="betSlipCount > 0"
                class="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-amber-500 text-gray-950 text-[10px] font-bold flex items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.5)] ring-2 ring-gray-800"
              >
                {{ betSlipCount }}
              </span>
            </button>
          </div>

          <!-- MY BETS -->
          <RouterLink
            to="/bets" 
            class="group relative flex flex-col items-center justify-center gap-1 flex-1 h-full pt-2.5 pb-2"
          >
            <span v-if="isActive('/bets')" class="active-tab-bulb" />
            <span v-if="isActive('/bets')" class="active-tab-indicator" />
            <div class="relative w-[21px] h-[21px] transition-all duration-300" :class="isActive('/bets') ? 'scale-110' : 'group-hover:scale-105 group-active:scale-95'">
              <svg class="w-full h-full" viewBox="0 0 24 24" fill="none" :stroke="isActive('/bets') ? '#FFFFFF' : 'rgba(255,255,255,0.45)'" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4h12l4 4v12H4z"/>
                <path d="M16 4v4h4"/>
                <path d="M8 12h8M8 16h5"/>
              </svg>
              <span
                v-if="myBetsCount > 0"
                class="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-amber-500 text-gray-950 text-[9px] font-bold flex items-center justify-center ring-2 ring-gray-800"
              >
                {{ myBetsCount }}
              </span>
            </div>
            <span class="relative text-[10px] leading-none tracking-[0.01em] transition-colors duration-300" :class="isActive('/bets') ? 'text-[#F2EFE9] font-semibold' : 'text-[#9CA3AF] font-medium'">
              My Bets
            </span>
          </RouterLink>

          <!-- ACCOUNT / PROFILE -->
          <RouterLink
            to="/profile"
            class="group relative flex flex-col items-center justify-center gap-1 flex-1 h-full pt-2.5 pb-2"
          >
            <span v-if="isActive('/profile')" class="active-tab-bulb" />
            <span v-if="isActive('/profile')" class="active-tab-indicator" />
            <div class="relative w-[21px] h-[21px] transition-all duration-300" :class="isActive('/profile') ? 'scale-110' : 'group-hover:scale-105 group-active:scale-95'">
              <svg class="w-full h-full" viewBox="0 0 24 24" fill="none" :stroke="isActive('/profile') ? '#FFFFFF' : 'rgba(255,255,255,0.45)'" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="8" r="3.8"/>
                <path d="M4.5 20c0-3.8 3.4-6.5 7.5-6.5s7.5 2.7 7.5 6.5"/>
              </svg>
            </div>
            <span class="relative text-[10px] leading-none tracking-[0.01em] transition-colors duration-300" :class="isActive('/profile') ? 'text-[#F2EFE9] font-semibold' : 'text-[#9CA3AF] font-medium'">
              Account
            </span>
          </RouterLink>

        </div>
      </div>
    </nav>
  </template>
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import BottomNavSkeleton from '../../skeletons/bottomNav/BottomNavSkeleton.vue'

// ---- Loading State ----
const isLoading = ref(true)

const props = defineProps({
  betSlipCount: { type: Number, default: 0 },
  myBetsCount: { type: Number, default: 0 },
})

defineEmits(['toggle-betslip'])

const route = useRoute()
const isHidden = ref(false)
let lastScrollY = 0

const isActive = (path) => {
  return route.path === path || route.path.startsWith(path + '/')
}

const handleScroll = () => {
  const currentScrollY = window.scrollY
  const scrollDelta = currentScrollY - lastScrollY

  if (currentScrollY <= 24) {
    isHidden.value = false
  } else if (Math.abs(scrollDelta) > 4) {
    isHidden.value = scrollDelta > 0
  }

  lastScrollY = currentScrollY
}

watch(() => route.fullPath, () => {
  isHidden.value = false
  lastScrollY = window.scrollY
})

onMounted(() => {
  lastScrollY = window.scrollY
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// ---- Simulate loading ----
setTimeout(() => {
  isLoading.value = false
}, 500)
</script>

<style scoped>
.safe-area-pb {
  padding-bottom: env(safe-area-inset-bottom);
}

.active-tab-bulb {
  position: absolute;
  top: 0;
  left: 50%;
  width: 100%;
  height: 48px;
  transform: translateX(-50%);
  clip-path: polygon(
    calc(50% - 16px) 0,
    calc(50% + 16px) 0,
    100% 42%,
    100% 72%,
    84% 100%,
    16% 100%,
    0 72%,
    0 42%
  );
  background: rgba(245, 158, 11, 0.14);
}

.active-tab-indicator {
  position: absolute;
  top: -1px;
  left: 50%;
  width: 32px;
  height: 2px;
  transform: translateX(-50%);
  border-radius: 9999px;
  background: #F59E0B;
}

.fab-idle {
  filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.55));
}
.fab-active {
  filter: drop-shadow(0 8px 20px rgba(245, 158, 11, 0.45));
}

.rim-idle {
  background: #374151;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.04);
}
.rim-active {
  background: #F59E0B;
}

.chip-idle {
  position: absolute;
  inset: 4px;
  background: #1F2937;
}
.chip-active {
  position: absolute;
  inset: 4px;
  background: #F59E0B;
}

.pulse-ring {
  border: 1.5px solid rgba(245, 158, 11, 0.55);
  animation: pulseRing 2.2s ease-out infinite;
}

@keyframes pulseRing {
  0% {
    transform: scale(0.92);
    opacity: 0.9;
  }
  70% {
    transform: scale(1.28);
    opacity: 0;
  }
  100% {
    transform: scale(1.28);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pulse-ring { animation: none; display: none; }
  * { transition-duration: 0.01ms !important; }
}
</style>