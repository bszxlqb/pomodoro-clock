// 10 种当前流行色系主题
// 每个主题定义一组 CSS 变量，通过 document.documentElement.style 应用

export const THEMES = [
  {
    id: 'default',
    name: '深邃夜空',
    emoji: '🌌',
    preview: ['#1a1a2e', '#16213e', '#667eea'],
    vars: {
      '--bg-gradient-work': 'linear-gradient(135deg, #1a1a2e 0%, #2d1f1f 100%)',
      '--bg-gradient-short': 'linear-gradient(135deg, #1a1a2e 0%, #1f2d1f 100%)',
      '--bg-gradient-long': 'linear-gradient(135deg, #1a1a2e 0%, #1f1f2d 100%)',
      '--bg-color': '#1a1a2e',
      '--card-bg': '#16213e',
      '--text-primary': '#ffffff',
      '--text-secondary': '#a0a0a0',
      '--work-color': '#e74c3c',
      '--short-break-color': '#27ae60',
      '--long-break-color': '#3498db',
      '--primary-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      '--primary-shadow': 'rgba(102, 126, 234, 0.4)',
      '--surface-alpha': 'rgba(255, 255, 255, 0.1)'
    }
  },
  {
    id: 'sakura',
    name: '樱花粉',
    emoji: '🌸',
    preview: ['#fce4ec', '#f8bbd0', '#ec407a'],
    vars: {
      '--bg-gradient-work': 'linear-gradient(135deg, #fff0f5 0%, #ffdae5 100%)',
      '--bg-gradient-short': 'linear-gradient(135deg, #fff0f5 0%, #ffe4ec 100%)',
      '--bg-gradient-long': 'linear-gradient(135deg, #fff0f5 0%, #f5d5e6 100%)',
      '--bg-color': '#fff0f5',
      '--card-bg': '#ffe4ec',
      '--text-primary': '#5d4157',
      '--text-secondary': '#a08794',
      '--work-color': '#ec407a',
      '--short-break-color': '#f48fb1',
      '--long-break-color': '#ce93d8',
      '--primary-gradient': 'linear-gradient(135deg, #f48fb1 0%, #ec407a 100%)',
      '--primary-shadow': 'rgba(236, 64, 122, 0.35)',
      '--surface-alpha': 'rgba(93, 65, 87, 0.08)'
    }
  },
  {
    id: 'mint',
    name: '薄荷绿',
    emoji: '🍃',
    preview: ['#e0f7f4', '#a5e6d7', '#26a69a'],
    vars: {
      '--bg-gradient-work': 'linear-gradient(135deg, #e8f8f5 0%, #c8f0e1 100%)',
      '--bg-gradient-short': 'linear-gradient(135deg, #e8f8f5 0%, #b8ecdc 100%)',
      '--bg-gradient-long': 'linear-gradient(135deg, #e8f8f5 0%, #b8e5e6 100%)',
      '--bg-color': '#e8f8f5',
      '--card-bg': '#d1f0e5',
      '--text-primary': '#1e3a3a',
      '--text-secondary': '#5d8a84',
      '--work-color': '#26a69a',
      '--short-break-color': '#66bb6a',
      '--long-break-color': '#4db6ac',
      '--primary-gradient': 'linear-gradient(135deg, #4db6ac 0%, #26a69a 100%)',
      '--primary-shadow': 'rgba(38, 166, 154, 0.35)',
      '--surface-alpha': 'rgba(30, 58, 58, 0.08)'
    }
  },
  {
    id: 'sunset',
    name: '落日橙',
    emoji: '🌅',
    preview: ['#ff9a56', '#ff6f61', '#f7411f'],
    vars: {
      '--bg-gradient-work': 'linear-gradient(135deg, #2d1810 0%, #4a2418 100%)',
      '--bg-gradient-short': 'linear-gradient(135deg, #2d1810 0%, #3d2418 100%)',
      '--bg-gradient-long': 'linear-gradient(135deg, #2d1810 0%, #2d2418 100%)',
      '--bg-color': '#2d1810',
      '--card-bg': '#3d2418',
      '--text-primary': '#fff0e0',
      '--text-secondary': '#d4a58a',
      '--work-color': '#ff6f61',
      '--short-break-color': '#ffab40',
      '--long-break-color': '#ff8a65',
      '--primary-gradient': 'linear-gradient(135deg, #ff9a56 0%, #ff6f61 100%)',
      '--primary-shadow': 'rgba(255, 111, 97, 0.4)',
      '--surface-alpha': 'rgba(255, 255, 255, 0.1)'
    }
  },
  {
    id: 'ocean',
    name: '海洋蓝',
    emoji: '🌊',
    preview: ['#0288d1', '#26c6da', '#00acc1'],
    vars: {
      '--bg-gradient-work': 'linear-gradient(135deg, #0a1929 0%, #12283f 100%)',
      '--bg-gradient-short': 'linear-gradient(135deg, #0a1929 0%, #0d2b3a 100%)',
      '--bg-gradient-long': 'linear-gradient(135deg, #0a1929 0%, #0e2f4a 100%)',
      '--bg-color': '#0a1929',
      '--card-bg': '#12283f',
      '--text-primary': '#e3f2fd',
      '--text-secondary': '#90a4ae',
      '--work-color': '#26c6da',
      '--short-break-color': '#4dd0e1',
      '--long-break-color': '#0288d1',
      '--primary-gradient': 'linear-gradient(135deg, #26c6da 0%, #00acc1 100%)',
      '--primary-shadow': 'rgba(38, 198, 218, 0.4)',
      '--surface-alpha': 'rgba(255, 255, 255, 0.08)'
    }
  },
  {
    id: 'forest',
    name: '森林绿',
    emoji: '🌲',
    preview: ['#0f2419', '#2d5a3d', '#4caf50'],
    vars: {
      '--bg-gradient-work': 'linear-gradient(135deg, #0f2419 0%, #1d3a29 100%)',
      '--bg-gradient-short': 'linear-gradient(135deg, #0f2419 0%, #1a3a24 100%)',
      '--bg-gradient-long': 'linear-gradient(135deg, #0f2419 0%, #1a3a35 100%)',
      '--bg-color': '#0f2419',
      '--card-bg': '#1d3a29',
      '--text-primary': '#e8f5e9',
      '--text-secondary': '#9ccc9e',
      '--work-color': '#66bb6a',
      '--short-break-color': '#8bc34a',
      '--long-break-color': '#26a69a',
      '--primary-gradient': 'linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)',
      '--primary-shadow': 'rgba(76, 175, 80, 0.4)',
      '--surface-alpha': 'rgba(255, 255, 255, 0.08)'
    }
  },
  {
    id: 'morandi',
    name: '莫兰迪灰',
    emoji: '🎨',
    preview: ['#c9c0b6', '#a8a196', '#7a7267'],
    vars: {
      '--bg-gradient-work': 'linear-gradient(135deg, #ebe6e0 0%, #d4cec5 100%)',
      '--bg-gradient-short': 'linear-gradient(135deg, #ebe6e0 0%, #d0cfc4 100%)',
      '--bg-gradient-long': 'linear-gradient(135deg, #ebe6e0 0%, #cbcbc9 100%)',
      '--bg-color': '#ebe6e0',
      '--card-bg': '#d9d3ca',
      '--text-primary': '#3d3830',
      '--text-secondary': '#7a7267',
      '--work-color': '#a08876',
      '--short-break-color': '#8b9d83',
      '--long-break-color': '#7a8b9a',
      '--primary-gradient': 'linear-gradient(135deg, #a8a196 0%, #7a7267 100%)',
      '--primary-shadow': 'rgba(122, 114, 103, 0.35)',
      '--surface-alpha': 'rgba(61, 56, 48, 0.08)'
    }
  },
  {
    id: 'lava',
    name: '熔岩红',
    emoji: '🔥',
    preview: ['#2d0a0a', '#8b0000', '#ff3838'],
    vars: {
      '--bg-gradient-work': 'linear-gradient(135deg, #1a0505 0%, #3d0f0f 100%)',
      '--bg-gradient-short': 'linear-gradient(135deg, #1a0505 0%, #2d1a0a 100%)',
      '--bg-gradient-long': 'linear-gradient(135deg, #1a0505 0%, #2d0f1a 100%)',
      '--bg-color': '#1a0505',
      '--card-bg': '#2d0a0a',
      '--text-primary': '#ffe0e0',
      '--text-secondary': '#c99a9a',
      '--work-color': '#ff3838',
      '--short-break-color': '#ff9500',
      '--long-break-color': '#ff5e5e',
      '--primary-gradient': 'linear-gradient(135deg, #ff3838 0%, #8b0000 100%)',
      '--primary-shadow': 'rgba(255, 56, 56, 0.4)',
      '--surface-alpha': 'rgba(255, 255, 255, 0.08)'
    }
  },
  {
    id: 'aurora',
    name: '极光紫',
    emoji: '💜',
    preview: ['#4a148c', '#7b1fa2', '#e91e63'],
    vars: {
      '--bg-gradient-work': 'linear-gradient(135deg, #1a0a2e 0%, #2d1449 100%)',
      '--bg-gradient-short': 'linear-gradient(135deg, #1a0a2e 0%, #1f2d49 100%)',
      '--bg-gradient-long': 'linear-gradient(135deg, #1a0a2e 0%, #2d1a3f 100%)',
      '--bg-color': '#1a0a2e',
      '--card-bg': '#2d1449',
      '--text-primary': '#f3e5f5',
      '--text-secondary': '#b39ddb',
      '--work-color': '#e91e63',
      '--short-break-color': '#9c27b0',
      '--long-break-color': '#7c4dff',
      '--primary-gradient': 'linear-gradient(135deg, #ba68c8 0%, #7b1fa2 100%)',
      '--primary-shadow': 'rgba(186, 104, 200, 0.4)',
      '--surface-alpha': 'rgba(255, 255, 255, 0.08)'
    }
  },
  {
    id: 'coffee',
    name: '咖啡棕',
    emoji: '☕',
    preview: ['#3e2723', '#795548', '#a1887f'],
    vars: {
      '--bg-gradient-work': 'linear-gradient(135deg, #2b1810 0%, #3e2723 100%)',
      '--bg-gradient-short': 'linear-gradient(135deg, #2b1810 0%, #3d2f1f 100%)',
      '--bg-gradient-long': 'linear-gradient(135deg, #2b1810 0%, #3d2418 100%)',
      '--bg-color': '#2b1810',
      '--card-bg': '#3e2723',
      '--text-primary': '#f5e6d3',
      '--text-secondary': '#bcaaa4',
      '--work-color': '#d7856a',
      '--short-break-color': '#a1887f',
      '--long-break-color': '#8d6e63',
      '--primary-gradient': 'linear-gradient(135deg, #a1887f 0%, #6d4c41 100%)',
      '--primary-shadow': 'rgba(161, 136, 127, 0.4)',
      '--surface-alpha': 'rgba(255, 255, 255, 0.08)'
    }
  }
]

export function getThemeById(id) {
  return THEMES.find(t => t.id === id) || THEMES[0]
}

export function applyTheme(themeId) {
  const theme = getThemeById(themeId)
  const root = document.documentElement
  Object.entries(theme.vars).forEach(([key, value]) => {
    root.style.setProperty(key, value)
  })
  root.setAttribute('data-theme', theme.id)
}
