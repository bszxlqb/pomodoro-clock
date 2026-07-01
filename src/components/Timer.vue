<template>
  <div class="timer-container">
    <div class="timer-ring" :class="currentStage">
      <svg class="progress-ring" viewBox="0 0 200 200">
        <circle
          class="progress-ring-circle-bg"
          cx="100"
          cy="100"
          r="90"
        />
        <circle
          class="progress-ring-circle"
          :class="currentStage"
          cx="100"
          cy="100"
          r="90"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="strokeDashoffset"
          stroke-linecap="round"
        />
      </svg>
      <div class="time-display">
        <div class="time">{{ formattedTime }}</div>
        <div class="stage-label">{{ stageLabel }}</div>
      </div>
    </div>

    <div class="timer-controls">
      <button class="btn btn-secondary btn-small" @click="$emit('reset')">
        🔄 重置
      </button>
      <button class="btn btn-primary" @click="toggleTimer">
        {{ isRunning ? '⏸️ 暂停' : '▶️ 开始' }}
      </button>
      <button class="btn btn-secondary btn-small" @click="$emit('skip')">
        ⏭️ 跳过
      </button>
    </div>

    <div class="alarm-notice" v-if="time === 0">
      <span>🔔 时间到！</span>
      <button class="btn btn-small stop-alarm-btn" @click="$emit('stop-alarm')">
        🔇 停止提醒
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  time: { type: Number, required: true },
  totalTime: { type: Number, required: true },
  isRunning: { type: Boolean, required: true },
  currentStage: { type: String, required: true }
})

const radius = 90
const circumference = 2 * Math.PI * radius

const strokeDashoffset = computed(() => {
  const progress = props.time / props.totalTime
  return circumference * (1 - progress)
})

const formattedTime = computed(() => {
  const minutes = Math.floor(props.time / 60)
  const seconds = props.time % 60
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
})

const stageLabel = computed(() => {
  const labels = {
    work: '专注时间',
    shortBreak: '短休息',
    longBreak: '长休息'
  }
  return labels[props.currentStage]
})

const emit = defineEmits(['start', 'pause', 'reset', 'skip', 'stop-alarm'])

const toggleTimer = () => {
  if (props.isRunning) {
    emit('pause')
  } else {
    emit('start')
  }
}
</script>

<style scoped>
.timer-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;
}

.timer-ring {
  position: relative;
  width: 220px;
  height: 220px;
  margin-bottom: 25px;
}

.progress-ring {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.progress-ring-circle-bg {
  fill: none;
  stroke: var(--surface-alpha);
  stroke-width: 8;
}

.progress-ring-circle {
  fill: none;
  stroke-width: 8;
  transition: stroke-dashoffset 0.5s ease, stroke 0.3s ease;
}

.progress-ring-circle.work {
  stroke: var(--work-color);
  filter: drop-shadow(0 0 10px var(--work-color));
}

.progress-ring-circle.shortBreak {
  stroke: var(--short-break-color);
  filter: drop-shadow(0 0 10px var(--short-break-color));
}

.progress-ring-circle.longBreak {
  stroke: var(--long-break-color);
  filter: drop-shadow(0 0 10px var(--long-break-color));
}

.time-display {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.time {
  font-size: 48px;
  font-weight: 700;
  letter-spacing: 2px;
  font-variant-numeric: tabular-nums;
}

.stage-label {
  font-size: 14px;
  color: var(--text-secondary);
  margin-top: 5px;
}

.timer-controls {
  display: flex;
  gap: 10px;
  align-items: center;
}

.alarm-notice {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-top: 15px;
  padding: 15px 20px;
  background: var(--surface-alpha);
  border-radius: 15px;
  border: 1px solid var(--work-color);
  animation: pulse 2s infinite;
}

.alarm-notice span {
  font-size: 16px;
  font-weight: 600;
  color: var(--work-color);
}

.stop-alarm-btn {
  background: var(--primary-gradient) !important;
  border: none !important;
  padding: 8px 20px !important;
  font-size: 13px !important;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}
</style>
