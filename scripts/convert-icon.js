const sharp = require('sharp')
const path = require('path')
const fs = require('fs')

const svgPath = path.join(__dirname, '../build/icon.svg')
const pngPath = path.join(__dirname, '../build/icon.png')

// 确保目录存在
if (!fs.existsSync(path.dirname(pngPath))) {
  fs.mkdirSync(path.dirname(pngPath), { recursive: true })
}

// 使用 sharp 将 SVG 转换为 PNG（应用图标需要至少 256x256）
sharp(svgPath)
  .resize(256, 256)
  .png()
  .toFile(pngPath)
  .then(() => {
    console.log('Icon converted successfully:', pngPath)
  })
  .catch((err) => {
    console.error('Error converting icon:', err)
    process.exit(1)
  })
