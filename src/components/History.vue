<template>
  <div class="history">
    <div class="history-header">
      <h3>📋 最近记录</h3>
      <button class="clear-btn" @click="handleClear" v-if="history.length > 0">
        清除
      </button>
    </div>

    <div v-if="groupedHistory.length === 0" class="empty-state">
      <div class="empty-icon">🍅</div>
      <p>还没有完成的番茄钟</p>
      <p class="empty-tip">开始你的第一个番茄吧！</p>
    </div>

    <div v-else class="history-list">
      <div
        v-for="(group, date) in groupedHistory"
        :key="date"
        class="history-group"
      >
        <div class="group-date">{{ formatDate(date) }}</div>
        <div
          v-for="record in group.records"
          :key="record.id"
          class="history-item"
        >
          <span class="record-icon">{{ getStageIcon(record.type) }}</span>
          <span class="record-time">{{ formatTime(record.startTime) }}</span>
          <span class="record-duration">{{ Math.round(record.duration / 60) }} 分钟</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { getHistory, clearHistory } from '../utils/storage'
import dayjs from 'dayjs'

const history = ref([])

async function loadHistory() {
  const allHistory = await getHistory()
  history.value = allHistory.filter(r => r.completed).reverse()
}

onMounted(() => {
  loadHistory()
})

const groupedHistory = computed(() => {
  const groups = {}
  history.value.forEach(record => {
    const date = dayjs(record.startTime).format('YYYY-MM-DD')
    if (!groups[date]) {
      groups[date] = { records: [] }
    }
    groups[date].records.push(record)
  })
  return groups
})

const formatDate = (date) => {
  const today = dayjs().format('YYYY-MM-DD')
  const yesterday = dayjs().subtract(1, 'day').format('YYYY-MM-DD')

  if (date === today) return '今天'
  if (date === yesterday) return '昨天'
  return dayjs(date).format('MM月DD日')
}

const formatTime = (time) => {
  return dayjs(time).format('HH:mm')
}

const getStageIcon = (type) => {
  const icons = {
    work: '🍅',
    shortBreak: '☕',
    longBreak: '🌿'
  }
  return icons[type] || '⏱️'
}

const handleClear = async () => {
  if (confirm('确定要清除所有历史记录吗？')) {
    await clearHistory()
    await loadHistory()
  }
}
</script>

<style scoped>
.history {
  padding: 5px;
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.history-header h3 {
  font-size: 14px;
  color: var(--text-secondary);
}

.clear-btn {
  background: none;
  border: none;
  color: #e74c3c;
  font-size: 12px;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 5px;
  transition: background 0.3s;
}

.clear-btn:hover {
  background: rgba(231, 76, 60, 0.1);
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 15px;
  opacity: 0.5;
}

.empty-state p {
  color: var(--text-secondary);
  font-size: 14px;
  margin-bottom: 5px;
}

.empty-tip {
  font-size: 12px !important;
  opacity: 0.7;
}

.history-group {
  margin-bottom: 15px;
}

.group-date {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 8px;
  padding-left: 5px;
}

.history-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 15px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  margin-bottom: 8px;
}

.record-icon {
  font-size: 18px;
}

.record-time {
  flex: 1;
  font-size: 14px;
}

.record-duration {
  font-size: 12px;
  color: var(--text-secondary);
}
</style>
