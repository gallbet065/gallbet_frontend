<template>
  <footer class="relative bg-gray-950 text-gray-300 border-t border-gray-800">
    <!-- Accent line -->
    <div class="h-0.5 w-full bg-gradient-to-r from-amber-500 via-amber-400/50 to-transparent"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div class="grid gap-10 lg:grid-cols-12">

        <!-- Brand + Payments -->
        <div class="lg:col-span-5">
          <div class="flex items-center gap-2.5">
            <img
              src="/icons/gallbet-192.png"
              alt="GallBet"
              class="h-10 w-10 shrink-0 rounded-xl"
            />
            <span class="text-xl sm:text-2xl font-black tracking-tight">
              <span class="text-white">Gall</span><span class="text-[#F59E0B]">Bet</span>
            </span>
          </div>

          <p class="mt-3 text-sm text-gray-400 max-w-sm">
            Tanzania's trusted sports betting platform — fast deposits, instant withdrawals and live odds.
          </p>

          <div class="mt-6">
            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-2.5">Payment Methods</p>
            <div class="flex flex-wrap gap-2">
              <span v-for="method in paymentMethods" :key="method"
                class="px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-700 text-xs font-semibold text-gray-300">
                {{ method }}
              </span>
            </div>
          </div>
        </div>

        <!-- Links -->
        <div class="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 mb-3">Company</p>
            <ul class="space-y-2.5 text-sm">
              <li>
                <a href="#" class="text-gray-400 hover:text-white transition-colors">About Us</a>
              </li>
              <li>
                <a href="#" class="text-gray-400 hover:text-white transition-colors">Terms & Conditions</a>
              </li>
              <li>
                <a href="#" class="text-gray-400 hover:text-white transition-colors">System Status</a>
              </li>
            </ul>
          </div>

          <div>
            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 mb-3">Support</p>
            <ul class="space-y-2.5 text-sm text-gray-400">
              <li>Help Center</li>
              <li>Responsible Gaming</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div class="col-span-2 sm:col-span-1">
            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 mb-3">Official Partner</p>
            <div class="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-900 border border-gray-700">
              <span class="text-xs font-bold text-white uppercase tracking-wider underline decoration-dotted decoration-amber-500 underline-offset-4">LALIGA</span>
            </div>
            <p class="mt-2 text-[11px] text-gray-500 leading-relaxed">
              Official GallBet Betting Partner
            </p>
          </div>
        </div>
      </div>

      <!-- Responsible Gambling Banner -->
      <div class="mt-10 rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div class="shrink-0 flex items-center justify-center h-11 w-11 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 font-black text-sm">
          18+
        </div>
        <div class="text-xs sm:text-[13px] leading-relaxed text-gray-400 space-y-1">
          <p>
            <span class="text-amber-400 font-semibold">Play responsibly.</span>
            Age 18 and above only. Betting is addictive and can be psychologically harmful.
          </p>
          <p class="text-gray-500">
            GallBet Tanzania is licensed by the Gaming Board of Tanzania.
          </p>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="mt-8 pt-6 border-t border-gray-800 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
        <p class="text-xs text-gray-500 text-center sm:text-left">
          <span class="text-gray-400 font-semibold">18+</span>
          <span class="mx-1.5 text-gray-700">|</span>
          © 2026 GallBet. All rights reserved.
        </p>

        <button
          type="button"
          @click="scrollToTop"
          class="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 border border-gray-700 text-xs font-semibold text-gray-300 hover:text-amber-400 hover:border-amber-500/50 transition-all"
        >
          Back to top
          <span class="flex items-center justify-center h-5 w-5 rounded-full bg-gray-800 group-hover:bg-amber-500/15 transition-colors">
            <svg class="w-3 h-3 transition-transform group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 15l7-7 7 7" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup>
const paymentMethods = ['Airtel', 'Vodacom', 'Yas', 'Halotel']

// Scroll to top function
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}
</script>
