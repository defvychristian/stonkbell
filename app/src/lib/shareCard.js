// Share card — renders a 1080 x 1350 PNG on a <canvas> and downloads it.
// No server, no external images. The card carries the stock, the meme text,
// the NAV reference stamp, the date, the StonkBell testnet line, and the
// full disclaimer in small print. A QR/link placeholder is drawn as a
// bordered box with the app URL text (a real QR code is a later asset;
// the placeholder is labelled as a link, never faked as a scannable code).

import { DISCLAIMER } from './config'

const W = 1080
const H = 1350

// Template gradients as canvas color stops (mirrors lib/memes.js).
const TEMPLATE_COLORS = {
  moon: ['#0b1e3a', '#123a6b', '#0a0f0a'],
  bell: ['#2a1e00', '#7a5b00', '#0a0f0a'],
  chart: ['#032b16', '#065f2e', '#0a0f0a'],
  laser: ['#2b0a3d', '#7c1d5e', '#0a0f0a'],
  vault: ['#12202b', '#1d4e5f', '#0a0f0a'],
  streak: ['#3d0a0a', '#b91c1c', '#0a0f0a'],
}

const TEMPLATE_ACCENTS = {
  moon: '#a6ff00',
  bell: '#ffd60a',
  chart: '#a6ff00',
  laser: '#ff4ecd',
  vault: '#5eead4',
  streak: '#fb923c',
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/)
  const lines = []
  let line = ''
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = test
    }
  }
  if (line) lines.push(line)
  return lines
}

function drawMemeText(ctx, text, cx, y, maxWidth, fontPx) {
  ctx.font = `900 ${fontPx}px Archivo, Inter, system-ui, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const lines = wrapText(ctx, text, maxWidth)
  const lineHeight = fontPx * 1.08
  const startY = y - ((lines.length - 1) * lineHeight) / 2
  lines.forEach((line, i) => {
    const ly = startY + i * lineHeight
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#000000'
    ctx.lineWidth = Math.max(8, fontPx / 6)
    ctx.strokeText(line, cx, ly)
    ctx.fillStyle = '#ffffff'
    ctx.fillText(line, cx, ly)
  })
  return lines.length
}

export function renderShareCard({ stock, meme, streak = 0, dateLabel }) {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  const accent = TEMPLATE_ACCENTS[meme.templateId] || '#a6ff00'
  const colors = TEMPLATE_COLORS[meme.templateId] || TEMPLATE_COLORS.moon

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, colors[0])
  bg.addColorStop(0.5, colors[1])
  bg.addColorStop(1, colors[2])
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Subtle diagonal stripes for texture
  ctx.save()
  ctx.globalAlpha = 0.05
  ctx.fillStyle = '#ffffff'
  for (let x = -H; x < W; x += 90) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x + 28, 0)
    ctx.lineTo(x + 28 + H, H)
    ctx.lineTo(x + H, H)
    ctx.closePath()
    ctx.fill()
  }
  ctx.restore()

  // Top bar: brand + date
  ctx.fillStyle = accent
  ctx.fillRect(0, 0, W, 10)
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#ffffff'
  ctx.font = '900 54px Archivo, Inter, system-ui, sans-serif'
  ctx.fillText('STONKBELL', 64, 92)
  ctx.textAlign = 'right'
  ctx.fillStyle = accent
  ctx.font = '700 34px Inter, system-ui, sans-serif'
  ctx.fillText(dateLabel || new Date().toISOString().slice(0, 10), W - 64, 92)

  // Stock pill
  ctx.textAlign = 'left'
  const pillText = `${stock.ticker}  ·  ${stock.company}`
  ctx.font = '700 36px Inter, system-ui, sans-serif'
  const pillW = ctx.measureText(pillText).width + 56
  roundRect(ctx, 64, 150, pillW, 64, 32)
  ctx.fillStyle = 'rgba(0,0,0,0.45)'
  ctx.fill()
  ctx.strokeStyle = accent
  ctx.lineWidth = 3
  ctx.stroke()
  ctx.fillStyle = '#ffffff'
  ctx.fillText(pillText, 92, 183)

  // Meme text, top and bottom
  drawMemeText(ctx, meme.top, W / 2, 330, W - 160, 84)
  drawMemeText(ctx, meme.bottom, W / 2, 700, W - 160, 84)

  // NAV reference stamp
  roundRect(ctx, 64, 820, W - 128, 150, 24)
  ctx.fillStyle = 'rgba(0,0,0,0.55)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.textAlign = 'left'
  ctx.fillStyle = '#9db09d'
  ctx.font = '600 30px Inter, system-ui, sans-serif'
  ctx.fillText('NAV — REFERENCE VALUE, NOT A LIVE PRICE', 96, 868)
  ctx.fillStyle = '#ffffff'
  ctx.font = '900 64px Archivo, Inter, system-ui, sans-serif'
  const navText = stock.nav_price != null ? `$${Number(stock.nav_price).toFixed(2)}` : 'NAV —'
  ctx.fillText(navText, 96, 928)
  ctx.textAlign = 'right'
  ctx.fillStyle = accent
  ctx.font = '800 36px Inter, system-ui, sans-serif'
  ctx.fillText(streak > 0 ? `STREAK  ${streak} DAYS` : 'BELL RINGER', W - 96, 928)

  // Link placeholder box (labelled as a link, not a fake QR code)
  roundRect(ctx, 64, 1010, 220, 220, 20)
  ctx.fillStyle = '#ffffff'
  ctx.fill()
  ctx.fillStyle = '#0a0f0a'
  ctx.textAlign = 'center'
  ctx.font = '900 44px Archivo, Inter, system-ui, sans-serif'
  ctx.fillText('LINK', 174, 1090)
  ctx.font = '700 26px Inter, system-ui, sans-serif'
  ctx.fillText('IN BIO / POST', 174, 1150)
  ctx.fillText('stonkbell', 174, 1190)

  // Right of the link box: app line + author
  ctx.textAlign = 'left'
  ctx.fillStyle = '#ffffff'
  ctx.font = '900 40px Archivo, Inter, system-ui, sans-serif'
  ctx.fillText('StonkBell — Base Sepolia Testnet', 320, 1060)
  ctx.fillStyle = '#c8d8c8'
  ctx.font = '500 32px Inter, system-ui, sans-serif'
  ctx.fillText(`Meme by ${meme.author || 'a Bell Ringer'}`, 320, 1115)
  ctx.fillText('Minted free on Base Sepolia. No real money.', 320, 1160)

  // Disclaimer in small print
  ctx.fillStyle = '#8fa08f'
  ctx.font = '400 21px Inter, system-ui, sans-serif'
  const discLines = wrapText(ctx, DISCLAIMER, W - 128)
  discLines.forEach((line, i) => {
    ctx.fillText(line, 64, 1270 + i * 28)
  })

  return canvas
}

export function downloadShareCard(opts) {
  const canvas = renderShareCard(opts)
  const a = document.createElement('a')
  const slug = (opts.stock?.ticker || 'stonkbell').toLowerCase()
  a.download = `stonkbell-${slug}-${opts.dateLabel || new Date().toISOString().slice(0, 10)}.png`
  a.href = canvas.toDataURL('image/png')
  a.click()
  return canvas
}

// Download just the meme artwork (studio preview) as a PNG.
export function downloadMemePng({ meme, stock }) {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1080
  const ctx = canvas.getContext('2d')
  const colors = TEMPLATE_COLORS[meme.templateId] || TEMPLATE_COLORS.moon
  const g = ctx.createLinearGradient(0, 0, 1080, 1080)
  g.addColorStop(0, colors[0])
  g.addColorStop(0.5, colors[1])
  g.addColorStop(1, colors[2])
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 1080, 1080)
  ctx.fillStyle = TEMPLATE_ACCENTS[meme.templateId] || '#a6ff00'
  ctx.fillRect(0, 0, 1080, 10)
  ctx.fillStyle = '#ffffff'
  ctx.font = '900 52px Archivo, Inter, system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(stock?.ticker || 'STONKBELL', 540, 90)
  drawMemeText(ctx, meme.top, 540, 330, 1080 - 140, 88)
  drawMemeText(ctx, meme.bottom, 540, 760, 1080 - 140, 88)
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  ctx.font = '700 30px Inter, system-ui, sans-serif'
  ctx.fillText('STONKBELL  ·  BASE SEPOLIA TESTNET  ·  PAPER ONLY', 540, 1010)
  const a = document.createElement('a')
  a.download = `stonkbell-meme-${(stock?.ticker || 'meme').toLowerCase()}.png`
  a.href = canvas.toDataURL('image/png')
  a.click()
}
