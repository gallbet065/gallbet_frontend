<template>
  <article
    @click="$emit('click')"
    class="group border-b border-gray-700 bg-gray-800 px-3 py-3 transition-colors duration-150 last:border-b-0 hover:bg-gray-700/60"
  >
    <div class="flex items-center justify-between gap-3">
      <div class="flex min-w-0 items-center gap-2">
        <span
          v-if="displayTime"
          class="truncate text-[11px] font-medium leading-none text-gray-400 sm:text-xs"
        >
          {{ displayTime }}
        </span>
        <span
          v-if="isHalfTime"
          class="rounded-md border border-[#F59E0B]/25 bg-[#F59E0B]/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#F59E0B]"
        >
          HT
        </span>
        <span
          v-else-if="game.status === 'FINISHED'"
          class="rounded-md bg-gray-700 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-gray-300"
        >
          FT
        </span>
        <span
          v-else-if="isLive"
          class="inline-flex items-center gap-1.5 rounded-md bg-[#F59E0B]/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#F59E0B]"
        >
          <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F59E0B]" />
          Live
        </span>
        <span
          v-else
          class="rounded-md bg-gray-700 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-gray-300"
        >
          Upcoming
        </span>
      </div>

      <button
        type="button"
        class="shrink-0 rounded-md p-1.5 text-gray-500 transition-colors hover:bg-gray-700 hover:text-[#F59E0B]"
        aria-label="View match details"
        @click.stop="$emit('click')"
      >
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 19V5m0 14h16" />
          <path d="m7 15 4-4 3 2 5-6" />
          <path d="M16 7h3v3" />
        </svg>
      </button>
    </div>

    <div class="mt-2.5 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-2">
      <div class="min-w-0 space-y-1.5">
        <div class="flex min-w-0 items-center gap-2">
          <span class="min-w-0 flex-1 truncate text-sm font-semibold leading-tight text-gray-100">
            {{ game.homeTeam }}
          </span>
          <span
            v-if="isLiveOrFinished"
            class="min-w-4 text-right text-sm font-bold tabular-nums text-white"
          >
            {{ game.currentScore?.home ?? 0 }}
          </span>
        </div>
        <div class="flex min-w-0 items-center gap-2">
          <span class="min-w-0 flex-1 truncate text-sm font-semibold leading-tight text-gray-300">
            {{ game.awayTeam }}
          </span>
          <span
            v-if="isLiveOrFinished"
            class="min-w-4 text-right text-sm font-bold tabular-nums text-white"
          >
            {{ game.currentScore?.away ?? 0 }}
          </span>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-px overflow-hidden rounded-sm bg-gray-600 p-px" @click.stop>
        <button
          v-for="outcome in outcomes"
          :key="outcome.type"
          type="button"
          class="odds-btn relative flex min-h-11 min-w-0 flex-col items-center justify-center gap-0.5 overflow-hidden px-1 py-1 transition-colors duration-150"
          :class="getButtonClass(outcome.type)"
          :aria-label="oddsAriaLabel(outcome)"
          :aria-pressed="isSelected(outcome.type)"
          :disabled="!oddsValue(outcome.type) || isOddsSelectionLocked(outcome.type)"
          @click="handleOddsClick(outcome.type)"
        >
          <span class="sr-only">
            {{ outcome.label }}
          </span>
          <svg
            v-if="isOddsSelectionLocked(outcome.type)"
            class="relative z-10 h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="4" y="10" width="16" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
          <span
            v-else
            class="relative z-10 text-sm font-bold tabular-nums sm:text-base"
            :class="isSelected(outcome.type) ? 'text-gray-950' : 'text-[#F59E0B]'"
          >
            {{ formatOdds(oddsValue(outcome.type)) }}
          </span>
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { useBetStore } from '../../../stores/bet/betStore.js'
import { useMinuteClock } from '../../../composables/useMinuteClock.js'

const props = defineProps({
  game: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['click'])
const currentTime = useMinuteClock()
const betStore = useBetStore()

const isLive = computed(() => props.game?.status === 'LIVE' || props.game?.live || false)
const isHalfTime = computed(() => props.game?.live_status === 'HT' || props.game?.status === 'HALF_TIME')

const isLiveOrFinished = computed(() => {
  return isLive.value || isHalfTime.value || ['HALF_TIME', 'FINISHED'].includes(props.game.status)
})

// ============================================
// 📅 HELPER FUNCTION KWA AJILI YA UPCOMING MATCH FORMATTING
// ============================================
function formatUpcomingTime(dateStr, timeStr) {
  if (!dateStr && !timeStr) return props.game?.time || ''

  try {
    let matchDateObj

    if (dateStr && timeStr) {
      matchDateObj = new Date(`${dateStr}T${timeStr}`)
      if (isNaN(matchDateObj.getTime())) {
        matchDateObj = new Date(`${dateStr} ${timeStr}`)
      }
    } else if (dateStr) {
      matchDateObj = new Date(dateStr)
    } else {
      return timeStr
    }

    if (isNaN(matchDateObj.getTime())) {
      return timeStr || dateStr
    }

    const today = new Date()
    const isToday =
      matchDateObj.getDate() === today.getDate() &&
      matchDateObj.getMonth() === today.getMonth() &&
      matchDateObj.getFullYear() === today.getFullYear()

    const timeFormatted = matchDateObj.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })

    if (isToday) {
      return `${timeFormatted} Today`
    } else {
      const dayName = matchDateObj.toLocaleDateString('en-US', { weekday: 'short' })
      const dayNum = String(matchDateObj.getDate()).padStart(2, '0')
      const monthNum = String(matchDateObj.getMonth() + 1).padStart(2, '0')

      return `${timeFormatted} ${dayName} ${dayNum}/${monthNum}`
    }
  } catch (err) {
    return timeStr || dateStr || ''
  }
}

// ============================================
// ⏱️ REALTIME COMPUTED DAKIKA & DATE/TIME UPDATE (BOOMBET LOGIC)
// ============================================
const formatLivePeriodTime = (elapsedValue) => {
  const parts = String(elapsedValue ?? '').trim().match(/^(\d+)(?:\s*\+\s*(\d+))?/)
  if (!parts) return null

  const minute = Number(parts[1])
  const period = minute <= 45 ? '1H' : '2H'
  const displayedMinute = parts[2]
    ? `${minute}+${parts[2]}'`
    : minute >= 90 ? "90+'" : `${minute}'`

  return `${period} | ${displayedMinute}`
}

const displayTime = computed(() => {
  if (!props.game) return ''
  if (isHalfTime.value || ['HALF_TIME', 'FINISHED'].includes(props.game.status)) return ''

  if (isLive.value) {
    // Tumia dakika halisi kutoka provider (status_code) kwanza; hii inaepuka
    // kuhesabu saa mwenyewe na kupotosha dakika baada ya halftime.
    const elapsedValue = props.game.live_minute
      ?? props.game.elapsed_minute
      ?? props.game.current_minute
      ?? props.game._raw?.live_minute
      ?? props.game._raw?.elapsed_minute
    if (elapsedValue !== undefined && elapsedValue !== null) {
      return formatLivePeriodTime(elapsedValue) || 'LIVE'
    }

    // API matches: usikokotoe dakika kwa saa. Tumia dakika ya provider tu;
    // kama haipo, onyesha LIVE ili kusiwe na tofauti kati ya kurasa.
    if ((props.game.source || props.game._raw?.source) === 'FOOTBALL_API') return 'LIVE'

    if (typeof props.game.time === 'string' && props.game.time.includes("'")) {
      return formatLivePeriodTime(props.game.time) || props.game.time
    }

    if (props.game.date && props.game.time && props.game.time.includes(':')) {
      const matchStart = new Date(`${props.game.date} ${props.game.time}`)
      const wallMinutes = Math.floor((currentTime.value - matchStart.getTime()) / 60000)

      if (!Number.isNaN(wallMinutes) && wallMinutes >= 0) {
        const script = props.game.predetermined_script || {}
        const firstHalfEnd = 45 + (Number(script.extra_time_mins?.ht) || 1)
        const halftimeBreak = Number(script.halftime_break_mins) || 15
        const elapsedMinutes = wallMinutes > firstHalfEnd + halftimeBreak
          ? wallMinutes - halftimeBreak
          : Math.min(wallMinutes, firstHalfEnd)
        return formatLivePeriodTime(elapsedMinutes) || 'LIVE'
      }
    }

    return 'LIVE'
  }

  // UPCOMING MATCH DISPLAY FORMAT
  return formatUpcomingTime(props.game.date || props.game.match_date, props.game.time || props.game.match_time)
})


const outcomes = [
  { type: 'home', label: '1', name: 'Home team' },
  { type: 'draw', label: 'X', name: 'Draw' },
  { type: 'away', label: '2', name: 'Away team' }
]

const oddsValue = (type) => {
  const outcome = type === 'home' ? '1' : type === 'draw' ? 'X' : '2'
  const markets = props.game?.markets
  if (Array.isArray(markets) && markets.length > 0) {
    const market = markets.find((item) => item?.market === '1X2 | Full Time')
    const selection = market?.selections?.find((item) => item?.name === outcome)
    const value = Number(selection?.odds)
    return Number.isFinite(value) && value > 1 ? value : null
  }

  const legacyOdds = props.game?.odds
  const value = Number(
    legacyOdds?.['1X2']?.[outcome]
      ?? legacyOdds?.[outcome]
      ?? legacyOdds?.[type]
  )
  return Number.isFinite(value) && value > 1 ? value : null
}

const parseMatchMinute = (value) => {
  const minute = String(value ?? '').match(/(?:^|\|\s*)(\d+)(?:\s*\+\s*\d+)?/)
  return minute ? Number(minute[1]) : null
}

const isOddsSelectionLocked = (type) => {
  const status = props.game?.status
  if (['FINISHED', 'CANCELLED'].includes(status)) return true
  if (!['LIVE', 'HALF_TIME'].includes(status) && !props.game?.live) return false

  const reportedMinute = props.game?.elapsed_minute ?? props.game?._raw?.elapsed_minute
  const minute = parseMatchMinute(reportedMinute) ?? parseMatchMinute(displayTime.value)
  if (!Number.isFinite(minute)) return false
  if (minute >= 90) return true
  return minute >= 85 && oddsValue(type) <= 1.15
}

const formatOdds = (odds) => {
  if (odds === undefined || odds === null || isNaN(odds)) return '-'
  return parseFloat(odds).toFixed(2)
}

const oddsAriaLabel = (outcome) => isOddsSelectionLocked(outcome.type)
  ? `${outcome.name} odds locked`
  : `${outcome.name} odds ${formatOdds(oddsValue(outcome.type))}`

const slipKeyForOutcome = (outcomeKey) => `${props.game.id}_1X2_${outcomeKey}`

const isSelected = (type) => {
  const outcomeKey = type === 'home' ? '1' : type === 'draw' ? 'X' : '2'
  return betStore.isSelected(props.game.id, slipKeyForOutcome(outcomeKey))
}

const getButtonClass = (type) => {
  const selected = isSelected(type)
  const hasOdds = oddsValue(type) !== null

  if (isOddsSelectionLocked(type)) {
    return 'bg-gray-700/70 text-gray-500 border-gray-600 cursor-not-allowed'
  }
  
  if (selected) {
    return 'selected bg-[#F59E0B] text-gray-950 shadow-lg shadow-[#F59E0B]/20 ring-1 ring-[#F59E0B]'
  }
  if (!hasOdds) {
    return 'bg-gray-700/70 text-gray-500 cursor-not-allowed'
  }
  return 'odds-glow bg-gray-700 text-[#F59E0B] hover:bg-gray-600 hover:text-[#F59E0B]'
}

const handleOddsClick = (type) => {
  const odds = oddsValue(type)
  if (!odds || isOddsSelectionLocked(type)) return
  
  const outcomeKey = type === 'home' ? '1' : type === 'draw' ? 'X' : '2'
  const pick = type === 'home' ? '1' : type === 'draw' ? 'X' : '2'
  const slipKey = slipKeyForOutcome(outcomeKey)
  
  if (betStore.isSelected(props.game.id, slipKey)) {
    betStore.removeFromSlip(props.game.id, slipKey)
    return
  }
  
  const selection = {
    matchId: props.game.id,
    matchName: `${props.game.homeTeam} vs ${props.game.awayTeam}`,
    league: props.game.league,
    market: '1X2 | Full Time',
    marketKey: slipKey,
    market_key: '1X2',
    outcome_key: outcomeKey,
    pick: pick,
    odds,
    type: 'sports',
    time: props.game.time || '',
    date: props.game.date || ''
  }
  
  betStore.addToSlip(selection)
  betStore.isOpen = true
}
</script>

<style scoped>
.odds-btn {
  isolation: isolate;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease,
    border-color 160ms ease,
    background-color 160ms ease;
}

.odds-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(circle at center, rgba(245, 158, 11, 0.16), transparent 75%);
  z-index: 1;
  opacity: 0;
  pointer-events: none;
  transition: opacity 160ms ease;
}

.odds-glow:hover {
  transform: translateY(-1px);
  box-shadow: 0 0 12px rgba(245, 158, 11, 0.18);
}
.odds-glow:hover::before,
.odds-btn.selected::before {
  opacity: 1;
}

.odds-btn.selected {
  box-shadow: 0 0 0 1px rgba(245, 158, 11, 0.35), 0 0 14px rgba(245, 158, 11, 0.2);
}

.odds-btn:active:not(:disabled) {
  transform: scale(0.97);
}

@media (prefers-reduced-motion: reduce) {
  .odds-btn {
    transition: none;
  }
}
</style>