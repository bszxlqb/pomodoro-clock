<template>
  <div class="statistics">
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-value">{{ todayCount }}</div>
        <div class="stat-label">今日完成</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ weekTotal }}</div>
        <div class="stat-label">本周完成</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ weekAverage }}</div>
        <div class="stat-label">日均完成</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ totalCount }}</div>
        <div class="stat-label">总计完成</div>
      </div>
    </div>

    <div class="chart-container">
      <h3>📅 本周趋势</h3>
      <div class="bar-chart">
        <div
          v-for="(day, index) in weekData"
          :key="index"
          class="bar-item"
        >
          <div
            class="bar"
            :style="{ height: (day.count / maxCount * 100) + '%' }"
          >
            <span v-if="day.count > 0">{{ day.count }}</span>
          </div>
          <div class="bar-label">{{ getDayName(day.date) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { getHistory, getWeekHistory, getTodayHistory } from '../utils/storage'
import dayjs from 'dayjs'

const history = ref([])
const weekData = ref([])
const todayCount = ref(0)

async function loadData() {
  history.value = await getHistory()
  weekData.value = await getWeekHistory()
  const todayRecords = await getTodayHistory()
  todayCount.value = todayRecords.length
}

onMounted(() => {
  loadData()
})

const weekTotal = computed(() => {
  return weekData.value.reduce((sum, day) => sum + day.count, 0)
})

const weekAverage = computed(() => {
  return Math.round(weekTotal.value / 7 * 10) / 10
})

const totalCount = computed(() => {
  return history.value.filter(r => r.completed).length
})

const maxCount = computed(() => {
  return Math.max(...weekData.value.map(d => d.count), 1)
})

const getDayName = (date) => {
  return dayjs(date).format('ddd')
}
</script>

<style scoped>
.statistics {
  padding: 5px;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 20px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  padding: 15px;
  text-align: center;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 5px;
}

.chart-container h3 {
  font-size: 14px;
  margin-bottom: 15px;
  color: var(--text-secondary);
}

.bar-chart {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 120px;
  padding: 0 5px;
}

.bar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  height: 100%;
}

.bar {
  width: 70%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 5px 5px 0 0;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 5px;
  font-size: 10px;
  min-height: 0;
  transition: height 0.3s ease;
}

.bar span {
  font-weight: 600;
}

.bar-label {
  font-size: 10px;
  color: var(--text-secondary);
  margin-top: 5px;
}
</style>
