import dayjs from 'dayjs'

// 使用 electron-store 持久化存储，打包后也能正常保存
// 添加内存缓存，避免重复 IPC 调用
let cachedHistory = null

/**
 * 根据日期范围过滤历史记录的通用函数
 */
function filterHistoryByDate(history, date) {
  return history.filter(record =>
    dayjs(record.startTime).format('YYYY-MM-DD') === date && record.completed
  )
}

export async function saveHistory(record) {
  try {
    const history = await getHistory()
    history.push(record)
    if (history.length > 1000) {
      history.shift()
    }
    // 更新缓存后再持久化，确保内存状态与持久化一致
    cachedHistory = history
    // 彻底转换为普通对象再通过 IPC 传输
    const plainHistory = JSON.parse(JSON.stringify(history))
    await window.electronAPI.saveHistory(plainHistory)
    return true
  } catch (e) {
    console.error('Failed to save history:', e)
    // 保存失败时重置缓存，避免状态不一致
    cachedHistory = null
    throw e // 向上传播错误，让调用者可以处理
  }
}

export async function getHistory() {
  try {
    if (cachedHistory === null) {
      cachedHistory = await window.electronAPI.getHistory()
    }
    return cachedHistory || []
  } catch (e) {
    console.log('Failed to get history:', e)
    return []
  }
}

export async function getTodayHistory() {
  const today = dayjs().format('YYYY-MM-DD')
  const history = await getHistory()
  return filterHistoryByDate(history, today)
}

export async function getHistoryByDays(days) {
  const history = await getHistory()
  const result = []
  for (let i = 0; i < days; i++) {
    const date = dayjs().subtract(i, 'day').format('YYYY-MM-DD')
    result.push({
      date,
      count: filterHistoryByDate(history, date).length
    })
  }
  return result.reverse()
}

export const getWeekHistory = () => getHistoryByDays(7)
export const getMonthHistory = () => getHistoryByDays(30)

export async function clearHistory() {
  try {
    cachedHistory = []
    await window.electronAPI.saveHistory([])
  } catch (e) {
    console.error('Failed to clear history:', e)
    throw e
  }
}
