<template>
  <div class="min-h-screen bg-gray-950 relative overflow-hidden flex flex-col">
    <!-- Ambient background glows -->
    <div class="pointer-events-none absolute -top-40 -left-32 h-96 w-96 rounded-full bg-amber-500/15 blur-[130px]" />
    <div class="pointer-events-none absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-amber-400/10 blur-[150px]" />

    <div class="relative z-10 flex-1 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col">

      <!-- Top-left logo -->
      <div class="flex items-center justify-between py-5 sm:py-6">
        <RouterLink to="/" class="flex items-center gap-2.5 select-none w-fit">
          <img
            src="/icons/gallbet-192.png"
            alt="GallBet"
            class="h-10 w-10 sm:h-11 sm:w-11 rounded-xl shadow-[0_6px_24px_rgba(245,158,11,0.35)]"
          />
          <span class="font-black text-xl sm:text-2xl tracking-tight">
            <span class="text-white">Gall</span><span class="text-amber-400">Bet</span>
          </span>
        </RouterLink>

        <RouterLink
          to="/"
          class="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-amber-400 transition-colors"
        >
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m0 0l6-6m-6 6l6 6" />
          </svg>
          Back to home
        </RouterLink>
      </div>

      <!-- Main split -->
      <div class="flex-1 grid lg:grid-cols-[1.05fr_minmax(0,420px)] gap-10 lg:gap-14 items-center pb-10">

        <!-- Left: brand story + features -->
        <section class="order-2 lg:order-1">
          <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-[11px] font-bold uppercase tracking-widest">
            <span class="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
            Sport · Live · Jackpot
          </span>

          <h1 class="mt-5 text-4xl sm:text-5xl xl:text-[3.4rem] font-black leading-[1.05] tracking-tight text-white">
            Your Game.
            <span class="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600">
              Your Odds. Your Win.
            </span>
          </h1>

          <p class="mt-4 text-sm sm:text-base text-gray-400 leading-relaxed max-w-lg">
            Cheza kwa uhuru ukiwa na GallBet — odds bora za live, kuweka na kutoa pesa kwa dakika, na michezo mipya kila siku.
          </p>

          <div class="mt-8 grid gap-3 max-w-lg">
            <div
              v-for="feature in features"
              :key="feature.title"
              class="flex items-start gap-3 rounded-2xl border border-gray-800 bg-gray-900/60 px-4 py-3"
            >
              <span class="shrink-0 h-9 w-9 rounded-xl bg-amber-400/10 border border-amber-400/20 text-base flex items-center justify-center">
                {{ feature.icon }}
              </span>
              <div>
                <p class="text-sm font-bold text-white">{{ feature.title }}</p>
                <p class="text-xs text-gray-500 mt-0.5">{{ feature.desc }}</p>
              </div>
            </div>
          </div>

          <div class="mt-7 flex flex-wrap items-center gap-2">
            <span class="text-[10px] font-bold uppercase tracking-widest text-gray-600 mr-1">We accept</span>
            <span
              v-for="method in paymentMethods"
              :key="method"
              class="px-2.5 py-1 rounded-lg bg-gray-900 border border-gray-800 text-[11px] font-semibold text-gray-400"
            >
              {{ method }}
            </span>
          </div>
        </section>

        <!-- Right: form card -->
        <section class="order-1 lg:order-2 w-full">
          <div class="rounded-3xl border border-gray-800 bg-gray-900/80 backdrop-blur-xl shadow-2xl shadow-black/40 p-5 sm:p-7">
            <RouterView />
          </div>

          <p class="mt-5 text-[11px] text-gray-500 text-center leading-relaxed">
            By continuing you agree to our
            <a href="#" class="text-amber-400 hover:underline">Terms of Service</a> and
            <a href="#" class="text-amber-400 hover:underline">Privacy Policy</a>.
            Must be 18+ to bet.
          </p>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'

const features = [
  { icon: '⚡', title: 'Instant Deposits & Withdrawals', desc: 'Pesa inaingia na kutoka kwa dakika chache kupitia mitandao ya simu.' },
  { icon: '🎯', title: 'Live Odds & Markets', desc: 'Odds zinazobadilika kwa wakati halisi kwenye maelfu ya mechi.' },
  { icon: '🛡️', title: 'Licensed & Secure', desc: 'Tunalinda akaunti yako na tunasimamiwa na Gaming Board of Tanzania.' },
]

const paymentMethods = ['Airtel', 'Vodacom', 'Yas', 'Halotel']
</script>
