let audioContext = null
let audioElement = null
let isPlayingCustom = false

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioContext
}

function getAudioElement() {
  if (!audioElement) {
    audioElement = new Audio()
  }
  return audioElement
}

// 停止当前播放的音乐
export function stopAlarmSound() {
  if (audioElement) {
    audioElement.pause()
    audioElement.currentTime = 0
  }
  isPlayingCustom = false
}

// 播放默认提示音
function playDefaultAlarm(volume = 80) {
  try {
    const ctx = getAudioContext()
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(800, ctx.currentTime)
    oscillator.frequency.setValueAtTime(600, ctx.currentTime + 0.1)
    oscillator.frequency.setValueAtTime(800, ctx.currentTime + 0.2)
    oscillator.frequency.setValueAtTime(600, ctx.currentTime + 0.3)
    oscillator.frequency.setValueAtTime(800, ctx.currentTime + 0.4)

    gainNode.gain.setValueAtTime(volume / 100, ctx.currentTime)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + 0.6)

    setTimeout(() => {
      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()
      osc2.connect(gain2)
      gain2.connect(ctx.destination)
      osc2.type = 'sine'
      osc2.frequency.setValueAtTime(800, ctx.currentTime)
      gain2.gain.setValueAtTime(volume / 100, ctx.currentTime)
      osc2.start(ctx.currentTime)
      osc2.stop(ctx.currentTime + 0.3)
    }, 800)

  } catch (error) {
    console.error('Failed to play alarm sound:', error)
  }
}

// 播放自定义音乐
export function playAlarmSound(volume = 80, customMusic = null) {
  stopAlarmSound()

  // 如果有自定义音乐，播放自定义音乐
  if (customMusic && customMusic !== 'default') {
    try {
      const audio = getAudioElement()
      // 确保路径格式正确
      let musicPath = customMusic
      if (!musicPath.startsWith('file://') && !musicPath.startsWith('http')) {
        musicPath = 'file:///' + musicPath.replace(/\\/g, '/')
      }
      console.log('Playing music:', musicPath)
      audio.src = musicPath
      audio.volume = volume / 100
      audio.loop = true

      audio.oncanplay = () => {
        console.log('Audio can play now')
      }

      audio.onerror = (e) => {
        console.error('Audio error:', e, audio.error)
        playDefaultAlarm(volume)
      }

      audio.play().then(() => {
        console.log('Music started successfully')
        isPlayingCustom = true
      }).catch(err => {
        console.warn('无法播放自定义音乐，使用默认提示音:', err)
        playDefaultAlarm(volume)
      })
      return
    } catch (error) {
      console.warn('播放自定义音乐失败，使用默认提示音:', error)
    }
  }

  // 播放默认提示音
  playDefaultAlarm(volume)
}

export function playClickSound() {
  try {
    const ctx = getAudioContext()
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(400, ctx.currentTime)
    gainNode.gain.setValueAtTime(0.1, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + 0.1)
  } catch (error) {
    console.error('Failed to play click sound:', error)
  }
}
