// ═══════════════════════════════════════════════════════════════
//  THRESHOLD'73
//  Inspired by Bob Dylan — "Knockin' on Heaven's Door" (1973)
// ═══════════════════════════════════════════════════════════════

import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import typewriterImg from './assets/images/typewriter-stage.png'
import cameraImg from './assets/images/reflekta-camera.png'
import lettersImg from './assets/images/postcards-archive.png'
import fabricBg from './assets/images/wood-sun-background.jpg'
import teaCupImg from './assets/images/tea-cup-corner.png'
import ConscienceSimulation from './ConscienceSimulation'

// ─── Config ───────────────────────────────────────────────────────────────────
const OR_KEY = import.meta.env.VITE_OPENROUTER_API_KEY ?? ''
const OR_BASE = 'https://openrouter.ai/api/v1/chat/completions'
const MODEL_TEXT = 'x-ai/grok-4.1-fast'
const MODEL_IMAGE = 'google/gemini-3.1-flash-image-preview'
const FONT = "'Instrument Serif', Georgia, serif"
const MONO = "'Courier Prime', 'Courier New', monospace"

// ─── Web Audio ────────────────────────────────────────────────────────────────
let _actx = null
const getActx = () => {
  if (!_actx) _actx = new (window.AudioContext || window.webkitAudioContext)()
  if (_actx.state === 'suspended') _actx.resume()
  return _actx
}

function playKey(type = 'key') {
  try {
    const ctx = getActx()
    const dur = type === 'enter' ? 0.16 : type === 'bs' ? 0.055 : 0.065
    const n = Math.floor(ctx.sampleRate * dur)
    const buf = ctx.createBuffer(1, n, ctx.sampleRate)
    const d = buf.getChannelData(0)
    const dk = type === 'enter' ? 22 : 58
    for (let i = 0; i < n; i++)
      d[i] = (Math.random() * 2 - 1) * Math.exp((-i / ctx.sampleRate) * dk)
    const src = ctx.createBufferSource(); src.buffer = buf
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 750
    const g = ctx.createGain()
    g.gain.setValueAtTime(type === 'enter' ? 0.7 : 0.5, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur)
    src.connect(hp); hp.connect(g); g.connect(ctx.destination)
    src.start(); src.stop(ctx.currentTime + dur + 0.01)
  } catch { /* silent fail */ }
}

function playShutter() {
  try {
    const ctx = getActx()
    const now = ctx.currentTime
    const n = Math.floor(ctx.sampleRate * 0.008)
    const buf = ctx.createBuffer(1, n, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) * 0.9
    const src = ctx.createBufferSource(); src.buffer = buf
    const g1 = ctx.createGain(); g1.gain.value = 0.8
    src.connect(g1); g1.connect(ctx.destination)
    src.start(now); src.stop(now + 0.015)
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(200, now)
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.12)
    const g2 = ctx.createGain()
    g2.gain.setValueAtTime(0.4, now)
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.13)
    osc.connect(g2); g2.connect(ctx.destination)
    osc.start(now); osc.stop(now + 0.14)
  } catch { /* silent fail */ }
}

function playTelegraphTap(strong = false) {
  try {
    const ctx = getActx()
    const now = ctx.currentTime
    const dur = strong ? 0.045 : 0.032
    const n = Math.floor(ctx.sampleRate * dur)
    const buf = ctx.createBuffer(1, n, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < n; i++) {
      const t = i / ctx.sampleRate
      d[i] = (Math.random() * 2 - 1) * Math.exp(-t * 95) * (strong ? 0.75 : 0.48)
    }
    const src = ctx.createBufferSource(); src.buffer = buf
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1200
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200
    const g = ctx.createGain()
    g.gain.setValueAtTime(strong ? 0.44 : 0.28, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + dur)
    src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(ctx.destination)
    src.start(now); src.stop(now + dur + 0.01)
  } catch { /* silent fail */ }
}

function playPhotoEject() {
  try {
    const ctx = getActx()
    const now = ctx.currentTime
    const dur = 0.52
    const n = Math.floor(ctx.sampleRate * dur)
    const buf = ctx.createBuffer(1, n, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < n; i++) {
      const t = i / ctx.sampleRate
      const flutter = 0.6 + Math.sin(t * 95) * 0.18 + Math.sin(t * 31) * 0.12
      const env = Math.min(1, t / 0.05) * Math.exp(-t * 2.2)
      d[i] = (Math.random() * 2 - 1) * flutter * env * 0.34
    }
    const src = ctx.createBufferSource(); src.buffer = buf
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1050; bp.Q.value = 0.75
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.22, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + dur)
    src.connect(bp); bp.connect(g); g.connect(ctx.destination)
    src.start(now); src.stop(now + dur + 0.03)
  } catch { /* silent fail */ }
}

function playDrawerOpen() {
  try {
    const ctx = getActx()
    const now = ctx.currentTime
    const dur = 0.38
    const n = Math.floor(ctx.sampleRate * dur)
    const buf = ctx.createBuffer(1, n, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < n; i++) {
      const t = i / ctx.sampleRate
      const scrape = Math.sin(t * 160) * 0.14 + (Math.random() * 2 - 1) * 0.42
      d[i] = scrape * Math.sin(Math.PI * Math.min(1, t / dur)) * Math.exp(-t * 1.9)
    }
    const src = ctx.createBufferSource(); src.buffer = buf
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.24, now)
    g.gain.exponentialRampToValueAtTime(0.001, now + dur)
    src.connect(lp); lp.connect(g); g.connect(ctx.destination)
    src.start(now); src.stop(now + dur + 0.02)

    const knock = ctx.createOscillator()
    knock.type = 'triangle'
    knock.frequency.setValueAtTime(82, now + 0.18)
    knock.frequency.exponentialRampToValueAtTime(48, now + 0.29)
    const kg = ctx.createGain()
    kg.gain.setValueAtTime(0.18, now + 0.18)
    kg.gain.exponentialRampToValueAtTime(0.001, now + 0.31)
    knock.connect(kg); kg.connect(ctx.destination)
    knock.start(now + 0.18); knock.stop(now + 0.32)
  } catch { /* silent fail */ }
}

// ─── RAG: Find relevant Vietnam War context ───────────────────────────────────
async function getContext(message) {
  try {
    const res = await fetch('/vietnam_war_data.json')
    if (!res.ok) return []
    const { events } = await res.json()
    const words = message.toLowerCase().match(/\b\w{3,}\b/g) ?? []
    return events
      .map(e => ({
        ...e,
        score: words.reduce((s, w) =>
          s + ([e.event, e.description, e.emotion, ...(e.keywords ?? [])].join(' ')
            .toLowerCase().includes(w) ? 1 : 0), 0),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
  } catch { return [] }
}

// ─── Demo fallback (no API key) ───────────────────────────────────────────────
function demoTelegram(msg) {
  return `WESTERN UNION TELEGRAM\n${'─'.repeat(32)}\nFROM: A SOUL AT THRESHOLD'73 STOP\nDATE: JANUARY 27 1973 STOP\n\nYOUR WORDS ARRIVED LIKE RAIN ON BURNED FIELDS STOP "${msg.slice(0, 40).toUpperCase()}..." THESE WORDS CROSS THE WIRE LIKE SMOKE OVER THE MEKONG DELTA STOP THE GUNS HAVE GONE QUIET NOW STOP MAMA PUT MY GUNS IN THE GROUND I CAN'T SHOOT THEM ANY MORE STOP THAT LONG BLACK CLOUD IS COMIN' DOWN STOP\n\nFEEL SO ALONE WITHOUT A SHIELD STOP WE KNOCK ON HEAVEN'S DOOR TOGETHER STOP\n${'─'.repeat(32)}\nEND TRANSMISSION — THRESHOLD'73`
}

// ─── OpenRouter helpers ───────────────────────────────────────────────────────
async function orFetch(model, messages, extra = {}) {
  if (!OR_KEY) return null
  const res = await fetch(OR_BASE, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OR_KEY}`,
      'HTTP-Referer': 'https://threshold73.app',
      'X-Title': "Threshold'73",
    },
    body: JSON.stringify({ model, messages, ...extra }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error?.message ?? `OpenRouter ${res.status}`)
  }
  return res.json()
}

// ─── Grok: Generate Telegram ──────────────────────────────────────────────────
async function generateTelegram(message, context) {
  if (!OR_KEY) return demoTelegram(message)
  const ctx = context.map(e => `[${e.date}] ${e.event}: ${e.description}`).join('\n')
  const data = await orFetch(MODEL_TEXT, [
    {
      role: 'system',
      content: `You are a poet-telegraphist at Western Union in 1973 America, channeling Bob Dylan's "Knockin' on Heaven's Door."

Transform the user's modern message into a period telegram:
— Start with: WESTERN UNION TELEGRAM, a line of dashes (────), FROM: A SOUL AT THRESHOLD'73 STOP, DATE: [a 1973 date] STOP
— Use "STOP" between every sentence (authentic telegram format)
— Dylan's poetic language: thresholds, open roads, rivers, doors, rain, darkness, light
— Weave Vietnam War references naturally from the context below
— End with a Dylan-esque closing line, dashes, and: END TRANSMISSION — THRESHOLD'73
— Max 160 words. ALL CAPS throughout.

Vietnam War context:
${ctx}`,
    },
    { role: 'user', content: message },
  ], { max_tokens: 300, temperature: 0.88 })
  return data.choices[0].message.content
}

// ─── Gemini: Generate Image ───────────────────────────────────────────────────
async function generateImage(telegram) {
  if (!OR_KEY) throw new Error('No VITE_OPENROUTER_API_KEY in .env')
  const scene = telegram
    .replace(/STOP/g, '')
    .replace(/[─\-=]+/g, '')
    .replace(/[^a-zA-Z0-9 ,.'!?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 320)

  const prompt =
    `Generate ONE portrait-oriented 4:5 vintage photograph print, like a small old family photo taken with a 1960s or ` +
    `early-1970s consumer camera, then scanned from a worn album. The whole output should feel like a physical ` +
    `archival photo print, not a cinematic still. Interpret this telegram as the source of the image subject and scene; ` +
    `do not add a default romance or default couple if the telegram does not call for it: ${scene}. ` +
    `Choose the main subject from the telegram context. Let the people vary naturally: women, men, children, elders, ` +
    `friends, families, neighbors, workers, travelers, students, musicians, or no people at all. Do not default to a man, ` +
    `do not default to soldiers, and do not default to a couple. Show soldiers, uniforms, weapons, or military vehicles only ` +
    `when the telegram explicitly suggests war, troops, combat, barracks, departure, or military service. It may be one ` +
    `person, several people, a family meal, friends together, an empty room, a road, a doorway, a riverbank, a bus station, ` +
    `a modest home, an object left behind, or a quiet aftermath scene. Only show a romantic couple when the telegram clearly ` +
    `suggests love, longing, reunion, or intimacy. ` +
    `The subject, mood, setting, clothing, props, weather, and body language must match the telegram's words and emotional ` +
    `tone. Keep every human and object historically plausible for circa 1973. ` +
    `Critical visual style: 4:5 vertical aspect ratio; black-and-white or heavily faded muted color; low dynamic range; ` +
    `slightly soft focus; box-camera/Instamatic feeling; visible film grain; dust specks; scratches; age stains; uneven ` +
    `exposure; slight lens blur; candid amateur framing. Include the photo paper itself inside the generated image: ` +
    `cream/off-white border around the picture, yellowed worn corners, deckled or scalloped edges, subtle album wear, ` +
    `maybe small black photo-corner marks at the edges. ` +
    `Avoid modern AI glamour. Do not make a wide landscape image, postcard, telegram, poster, collage, album page with ` +
    `multiple photos, cinematic movie scene, glossy studio portrait, illustration, painting, or graphic design. No readable ` +
    `words, no captions, no signage as a focus, no modern cars, no modern clothing, no forced man-and-woman couple.`

  const data = await orFetch(MODEL_IMAGE,
    [{ role: 'user', content: prompt }],
    { modalities: ['image', 'text'] }
  )

  const message = data?.choices?.[0]?.message
  if (!message) throw new Error('Empty image response from API')

  // OpenRouter returns images in message.images array
  if (message.images?.length > 0) {
    return message.images[0].image_url.url
  }

  // Fallback: content array with image_url parts
  if (Array.isArray(message.content)) {
    const imgPart = message.content.find(p => p.type === 'image_url')
    if (imgPart) return imgPart.image_url.url
  }

  throw new Error('No image in response')
}

// ═══════════════════════════════════════════════════════════════
//  COMPONENTS
// ═══════════════════════════════════════════════════════════════

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar({ count, onArchive }) {
  return (
    <nav
      className="flex items-center justify-between px-10 flex-shrink-0"
      style={{ fontFamily: FONT, height: '64px' }}
    >
      <span className="text-[21px] tracking-[0.17em] font-bold text-[#2e2820]">
        THRESHOLD'73
      </span>
      <div className="flex items-center gap-8 text-[13.5px] tracking-wide text-[#3a3228]">
        <span
          className="px-5 py-[7px] rounded-full text-[#2e2820]"
          style={{ background: '#c4b484' }}
        >
          Home
        </span>
        <button
          onClick={onArchive}
          className="flex items-center gap-2 hover:text-[#2e2820] transition-colors cursor-pointer"
        >
          Archive
          {count > 0 && (
            <span
              className="w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center text-[#2e2820]"
              style={{ background: '#c4b484' }}
            >
              {count}
            </span>
          )}
        </button>
      </div>
    </nav>
  )
}

// ─── Typing Modal ─────────────────────────────────────────────────────────────
function TypingModal({ onSubmit, onClose, busy }) {
  const [text, setText] = useState('')
  const ref = useRef(null)

  useEffect(() => { const t = setTimeout(() => ref.current?.focus(), 80); return () => clearTimeout(t) }, [])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape' && !busy) { onClose(); return }
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { if (text.trim() && !busy) onSubmit(text.trim()); return }
    if (e.key === 'Enter') { playKey('enter'); playTelegraphTap(true) }
    else if (e.key === 'Backspace') playKey('bs')
    else if (e.key.length === 1) { playKey('key'); playTelegraphTap(false) }
  }, [text, busy, onClose, onSubmit])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(255,250,239,0.88)', backdropFilter: 'blur(10px)' }}
      onClick={(e) => { if (e.target === e.currentTarget && !busy) onClose() }}
    >
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.06, type: 'spring', damping: 26, stiffness: 260 }}
        className="w-full max-w-[580px] px-4"
      >
        {/* Paper sheet */}
        <div
          className="relative bg-[#faf8f0] rounded-sm overflow-hidden"
          style={{
            boxShadow: '0 8px 48px rgba(0,0,0,0.14), 0 2px 10px rgba(0,0,0,0.07)',
            minHeight: '340px',
          }}
        >
          {/* Red margin */}
          <div className="absolute top-0 bottom-0 left-[62px] border-l border-red-300/50 pointer-events-none z-10" />
          {/* Ruled lines */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent 31px, #ddd8ce 31px, #ddd8ce 32px)',
              backgroundSize: '100% 32px',
              backgroundPosition: '0 42px',
            }}
          />
          <textarea
            ref={ref}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={busy}
            placeholder="Type a message you wish to send from today to 1973..."
            className="relative z-20 w-full resize-none outline-none bg-transparent text-[#2e2820] placeholder-[#b8a898] disabled:opacity-50"
            style={{
              fontFamily: MONO,
              fontSize: '14.5px',
              lineHeight: '32px',
              padding: '16px 28px 28px 80px',
              minHeight: '340px',
              letterSpacing: '0.04em',
            }}
          />
        </div>

        {/* Controls bar */}
        <div className="flex items-center justify-between mt-3 px-0.5">
          <p
            className="text-[11px] tracking-[0.22em] uppercase text-[#9a8a7a]"
            style={{ fontFamily: FONT }}
          >
            {busy ? 'Transmitting to 1973…' : '⌘ Enter to send · Esc to close'}
          </p>
          {busy ? (
            <div
              className="telegram-loading-bar"
              role="status"
              aria-label="Transmitting"
            >
              <span />
            </div>
          ) : (
            <button
              onClick={() => text.trim() && onSubmit(text.trim())}
              disabled={!text.trim()}
              className="px-4 py-2 rounded text-[12px] tracking-widest text-[#2e2820] disabled:opacity-35 transition-all cursor-pointer"
              style={{ fontFamily: FONT, background: '#c4b484' }}
            >
              Send to 1973 →
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── Telegram Modal ───────────────────────────────────────────────────────────
function TelegramModal({ item, onClose }) {
  const lines = item.telegram.split('\n')

  useEffect(() => {
    const clean = item.telegram.replace(/\s+/g, '')
    if (!clean) return undefined
    let i = 0
    const limit = Math.min(clean.length, 90)
    const timer = setInterval(() => {
      playTelegraphTap(i % 7 === 0)
      i += 1
      if (i >= limit) clearInterval(timer)
    }, 42)
    return () => clearInterval(timer)
  }, [item.telegram])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(28,22,16,0.78)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: 'spring', damping: 26, stiffness: 280 }}
        className="relative w-full max-w-xl bg-[#faf8f0] rounded-sm overflow-hidden flex flex-col"
        style={{ boxShadow: '0 24px 80px rgba(0,0,0,0.45)', maxHeight: '88vh' }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-3 flex-shrink-0"
          style={{ background: '#2e2820' }}
        >
          <span
            className="text-[10px] tracking-[0.32em] uppercase"
            style={{ fontFamily: FONT, color: '#c4b484' }}
          >
            Western Union — Threshold'73
          </span>
          <button
            onClick={onClose}
            className="text-xl leading-none cursor-pointer transition-colors hover:text-white"
            style={{ color: '#c4b484' }}
          >
            ×
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-8">
          {/* Telegram text */}
          <div
            className="text-[12.5px] leading-7 text-[#2e2820] whitespace-pre-wrap"
            style={{ fontFamily: MONO }}
          >
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
              >
                {line || ' '}
              </motion.div>
            ))}
          </div>

          {/* Image */}
          {item.image && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <img
                src={item.image}
                alt="Generated 1973 photograph"
                className="w-full rounded-sm"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}
              />
              <p
                className="text-center text-[10px] tracking-[0.3em] text-[#9a8a7a] mt-2 uppercase"
                style={{ fontFamily: FONT }}
              >
                Polaroid — 1973
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── Archive Modal ────────────────────────────────────────────────────────────
function ArchiveModal({ items, onClose, photoMode = false, onDevelopPhoto, onDeleteItem, developingId }) {
  const visibleItems = photoMode ? items.filter(item => item.image) : items
  const emptyCopy = photoMode
    ? 'No photographs yet.'
    : 'No transmissions yet.'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`fixed inset-0 z-50 flex ${photoMode ? 'justify-end' : ''}`}
      style={{ background: 'rgba(28,22,16,0.82)', backdropFilter: 'blur(10px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <motion.aside
        initial={{ x: photoMode ? '100%' : '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: photoMode ? '100%' : '-100%' }}
        transition={{ type: 'spring', damping: 32, stiffness: 260 }}
        className="h-full bg-[#FFFAEF] overflow-y-auto flex flex-col"
        style={{
          width: '100%',
          maxWidth: '520px',
          boxShadow: photoMode ? '-4px 0 48px rgba(0,0,0,0.35)' : '4px 0 48px rgba(0,0,0,0.35)',
        }}
      >
        {/* Header */}
        <div
          className="sticky top-0 z-10 flex items-end justify-between px-8 pt-8 pb-5 border-b border-[#e8e0cc]"
          style={{ background: '#FFFAEF' }}
        >
          <div>
            <h2
              className="text-[28px] text-[#2e2820] tracking-widest font-normal"
              style={{ fontFamily: FONT }}
            >
              {photoMode ? 'Photo Archive' : 'Archive'}
            </h2>
            <p
              className="text-[10px] tracking-[0.3em] text-[#9a8a7a] mt-0.5 uppercase"
              style={{ fontFamily: FONT }}
            >
              {photoMode
                ? `${visibleItems.length} Photograph${visibleItems.length !== 1 ? 's' : ''}`
                : `${items.length} Transmission${items.length !== 1 ? 's' : ''}`}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-2xl text-[#9a8a7a] hover:text-[#2e2820] transition-colors cursor-pointer pb-1"
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 px-8 py-7 flex flex-col gap-7">
          {visibleItems.length === 0 ? (
            <div className="flex-1 flex items-center justify-center py-20">
              <p
                className="text-[#b0a090] text-[12px] tracking-[0.2em] text-center leading-7 uppercase"
                style={{ fontFamily: FONT }}
              >
                {emptyCopy}<br />{photoMode ? 'Develop a photograph from the archive.' : 'Click the typewriter to begin.'}
              </p>
            </div>
          ) : (
            [...visibleItems].reverse().map((item, i) => {
              const canFlip = Boolean(item.image)

              if (photoMode) {
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="relative border border-[#e8e0cc] bg-[#faf8f0] rounded-sm overflow-hidden"
                    style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}
                  >
                    <button
                      type="button"
                      aria-label="Delete photograph"
                      title="Delete"
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteItem(item.id)
                      }}
                      className="absolute z-20 top-2 right-2 w-9 h-9 rounded-full text-xl leading-none flex items-center justify-center transition-colors cursor-pointer"
                      style={{ background: 'rgba(46,40,32,0.82)', color: '#c4b484' }}
                    >
                      ×
                    </button>
                    <div className="w-full" style={{ aspectRatio: '4 / 5' }}>
                      <img
                        src={item.image}
                        alt="Photograph"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </motion.article>
                )
              }

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className={`relative ${canFlip ? 'archive-flip-card' : ''}`}
                >
                  <button
                    type="button"
                    aria-label="Delete transmission"
                    title="Delete"
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteItem(item.id)
                    }}
                    className="absolute z-20 top-2 right-2 w-9 h-9 rounded-full text-xl leading-none flex items-center justify-center transition-colors cursor-pointer"
                    style={{ background: 'rgba(46,40,32,0.82)', color: '#c4b484' }}
                  >
                    ×
                  </button>
                  <div className={canFlip ? 'archive-flip-inner' : ''}>
                    <div
                      className="archive-flip-face archive-flip-front border border-[#e8e0cc] bg-[#faf8f0] rounded-sm overflow-hidden"
                      style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}
                    >
                      <div className="p-5">
                        <p
                          className="text-[10px] tracking-[0.28em] text-[#9a8a7a] uppercase mb-3"
                          style={{ fontFamily: FONT }}
                        >
                          {new Date(item.date).toLocaleDateString('en-US', {
                            month: 'long', day: 'numeric', year: 'numeric',
                          })}
                        </p>
                        <pre
                          className="text-[11.5px] leading-[22px] text-[#3a3228] whitespace-pre-wrap"
                          style={{ fontFamily: MONO }}
                        >
                          {item.telegram}
                        </pre>
                        {item.originalMessage && (
                          <p
                            className="mt-4 text-[11px] italic text-[#9a8a7a] border-t border-[#e8e0cc] pt-3"
                            style={{ fontFamily: FONT }}
                          >
                            Original: "{item.originalMessage}"
                          </p>
                        )}
                        {!photoMode && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              onDevelopPhoto(item)
                            }}
                            disabled={developingId === item.id}
                            className="mt-5 w-full px-4 py-3 rounded-sm text-[11px] tracking-[0.22em] uppercase disabled:opacity-45 cursor-pointer transition-colors"
                            style={{ fontFamily: FONT, background: '#2e2820', color: '#c4b484' }}
                          >
                            {developingId === item.id ? 'Developing…' : item.image ? 'Develop Again' : 'Develop Photograph'}
                          </button>
                        )}
                      </div>
                    </div>

                    {canFlip && (
                      <div className="archive-flip-face archive-flip-back border border-[#e8e0cc] rounded-sm overflow-hidden">
                        <img
                          src={item.image}
                          alt="Photograph"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </motion.article>
              )
            })
          )}
        </div>
      </motion.aside>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════
//  MAIN APP
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [showTyping, setShowTyping] = useState(false)
  const [showTelegram, setShowTelegram] = useState(false)
  const [showArchive, setShowArchive] = useState(false)
  const [archivePhotoMode, setArchivePhotoMode] = useState(false)
  const [currentItem, setCurrentItem] = useState(null)   // {id,telegram,image,originalMessage,date}
  const [busyTelegram, setBusyTelegram] = useState(false)
  const [developingId, setDevelopingId] = useState(null)
  const [flash, setFlash] = useState(false)
  const [error, setError] = useState(null)
  const [hoverTW, setHoverTW] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [showSimulation, setShowSimulation] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted
    }
  }, [isMuted])

  useEffect(() => {
    const startAudio = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play().catch(e => console.log('Autoplay prevented', e))
      }
    }
    window.addEventListener('click', startAudio)
    window.addEventListener('keydown', startAudio)
    window.addEventListener('scroll', startAudio)
    return () => {
      window.removeEventListener('click', startAudio)
      window.removeEventListener('keydown', startAudio)
      window.removeEventListener('scroll', startAudio)
    }
  }, [])

  const [archive, setArchive] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('t73_archive') ?? '[]')
      if (stored.length > 0) return stored
      return [{
        id: 19730000,
        telegram: "WESTERN UNION TELEGRAM\n────────────────────────────────\nFROM: A SOUL AT THRESHOLD'73 STOP\nDATE: JANUARY 27 1973 STOP\n\nYOUR WORDS ARRIVED LIKE RAIN ON BURNED FIELDS STOP THESE WORDS CROSS THE WIRE LIKE SMOKE OVER THE MEKONG DELTA STOP THE GUNS HAVE GONE QUIET NOW STOP THAT LONG BLACK CLOUD IS COMIN' DOWN STOP\n\nFEEL SO ALONE WITHOUT A SHIELD STOP WE KNOCK ON HEAVEN'S DOOR TOGETHER STOP\n────────────────────────────────\nEND TRANSMISSION — THRESHOLD'73",
        image: null,
        originalMessage: "Starter message from 1973",
        date: "1973-01-27T00:00:00.000Z"
      }]
    } catch {
      return []
    }
  })
  const photoCount = archive.filter(item => item.image).length

  const persist = useCallback((list) => {
    setArchive(list)
    try { localStorage.setItem('t73_archive', JSON.stringify(list)) } catch { /* ignore storage errors */ }
  }, [])

  // ── Submit: RAG → OpenAI ──────────────────────────────────────
  const handleSubmit = useCallback(async (message) => {
    setBusyTelegram(true)
    setError(null)
    try {
      const context = await getContext(message)
      const telegram = await generateTelegram(message, context)
      const item = { id: Date.now(), telegram, image: null, originalMessage: message, date: new Date().toISOString() }
      setCurrentItem(item)
      setShowTyping(false)
      setShowTelegram(true)
    } catch (e) {
      setError(e.message)
    } finally {
      setBusyTelegram(false)
    }
  }, [])

  // ── Generate Image from archive selection ────────────────────
  const handleDevelopPhoto = useCallback(async (item) => {
    if (!item || developingId) return
    setDevelopingId(item.id)
    setError(null)
    playShutter()
    setFlash(true)
    setTimeout(() => setFlash(false), 260)
    try {
      const imageUrl = await generateImage(item.telegram)
      const updated = { ...item, image: imageUrl }
      const idx = archive.findIndex(a => a.id === updated.id)
      const next = idx >= 0
        ? archive.map(a => a.id === updated.id ? updated : a)
        : [...archive, updated]
      persist(next)
      if (currentItem?.id === updated.id) setCurrentItem(updated)
      playShutter()
      playPhotoEject()
      setFlash(true)
      setTimeout(() => setFlash(false), 380)
    } catch (e) {
      setError(e.message)
    } finally {
      setDevelopingId(null)
    }
  }, [developingId, archive, persist, currentItem])

  // ── Close Telegram Modal — save to archive ────────────────────
  const closeTelegram = useCallback(() => {
    if (currentItem) {
      const idx = archive.findIndex(a => a.id === currentItem.id)
      if (idx < 0) persist([...archive, currentItem])
    }
    setShowTelegram(false)
    setCurrentItem(null)
  }, [currentItem, archive, persist])

  // ── Camera click ──────────────────────────────────────────────
  const handleCamera = useCallback(() => {
    playShutter()
    setFlash(true)
    setTimeout(() => setFlash(false), 380)
    setArchivePhotoMode(true)
    setShowArchive(true)
  }, [])

  const openArchive = useCallback(() => {
    playDrawerOpen()
    setArchivePhotoMode(false)
    setShowArchive(true)
  }, [])

  const closeArchive = useCallback(() => {
    setShowArchive(false)
    setArchivePhotoMode(false)
  }, [])

  const handleDeleteArchiveItem = useCallback((id) => {
    persist(archive.filter(item => item.id !== id))
    if (currentItem?.id === id) setCurrentItem(null)
    if (developingId === id) setDevelopingId(null)
  }, [archive, persist, currentItem, developingId])

  return (
    <div
      className="w-screen h-screen overflow-y-auto overflow-x-hidden flex flex-col snap-y snap-mandatory bg-[#FFFAEF]"
      style={{ fontFamily: FONT }}
    >
      <audio ref={audioRef} src="/song.mp3" autoPlay loop className="hidden" />

      {/* ── Fixed Audio Toggle Button ── */}
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="fixed top-6 right-6 z-50 p-3 rounded-full bg-[#FFFAEF]/80 backdrop-blur-md border border-[#c4b484] flex items-center justify-center cursor-pointer select-none transition-all hover:scale-105"
        style={{ boxShadow: '0 4px 18px rgba(0,0,0,0.1)' }}
        title={isMuted ? 'Unmute music' : 'Mute music'}
      >
        {isMuted ? (
          <svg className="w-5 h-5 text-[#2e2820]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.586 15H4a1 1 0 01-1-1V10a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
          </svg>
        ) : (
          <svg className="w-5 h-5 text-[#2e2820]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1V10a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
        )}
      </button>

      {/* ── Welcome/Intro Section ── */}
      <div className="w-full h-screen flex-shrink-0 relative flex flex-col items-center justify-center snap-start bg-[#FFFAEF] overflow-hidden select-none">
        {/* Background video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none select-none"
          style={{ opacity: '0.85' }}
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>

        {/* Intro text */}
        <div className="relative z-10 max-w-3xl px-8 text-center flex flex-col items-center justify-center gap-7 select-none pointer-events-none" style={{ transform: 'translateY(-36px)' }}>
          <h1 className="text-[44px] md:text-[54px] font-normal tracking-[0.16em] text-[#2e2820] uppercase select-none leading-tight" style={{ fontFamily: FONT }}>
            Welcome aboard THRESHOLD'73
          </h1>
          <p className="text-[18px] md:text-[21px] leading-relaxed text-[#413a30] select-none text-balance max-w-2xl font-light" style={{ fontFamily: FONT }}>
            Make yourself comfortable. The tracks are set for 1973. Leave the noise of today behind, sit at the desk, and type whatever is on your mind. Your destination awaits within the ink.
          </p>

          {/* Scroll down indicator / button to prompt scroll */}
          <div className="mt-6 flex flex-col items-center gap-3 animate-bounce">
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#7c7c7c] font-semibold" style={{ fontFamily: FONT }}>
              Scroll down to begin
            </span>
            <svg className="w-5 h-5 text-[#7c7c7c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>

      {/* ── Existing Desk View ── */}
      <div className="w-full h-screen flex-shrink-0 flex flex-col relative snap-start bg-[#FFFAEF] overflow-hidden">
        {/* ── Hero ── */}
        <div
          className="relative flex-1 overflow-hidden"
          style={{
            backgroundImage: `url(${fabricBg})`,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center center',
          }}
        >

          {/* ─ Box — top right ─────────────────────────────────── */}
          <div
            className="absolute z-20"
            style={{ right: '8%', top: '-10%', width: '30%', transform: 'rotate(8deg)' }}
          >
            <motion.div
              className="cursor-pointer select-none relative"
              whileHover={{
                scale: 1.05,
                rotate: 6,
                filter: 'drop-shadow(0 14px 36px rgba(0,0,0,0.22))',
              }}
              initial={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.14))' }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              onClick={() => setShowSimulation(true)}
              title="Mysterious Box"
            >
              <img src="/box.png" alt="Wooden Box" className="w-full h-auto block rounded-sm" draggable={false} />
            </motion.div>
          </div>

          {/* Subtle wash for readability */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 62% 72% at 50% 65%, rgba(255,250,239,0.34) 0%, rgba(255,250,239,0.18) 52%, rgba(78,49,27,0.1) 100%)',
            }}
          />

          <img
            src={teaCupImg}
            alt=""
            aria-hidden="true"
            className="absolute z-10 pointer-events-none select-none"
            style={{
              top: '-4%',
              left: '-9%',
              width: '30%',
              filter: 'drop-shadow(0 16px 34px rgba(0,0,0,0.2))',
            }}
            draggable={false}
          />

          {/* ─ Letters / Archive — left center ─────────────────── */}
          <div
            className="absolute z-20"
            style={{ left: '-7%', top: '55%', width: '40%', transform: 'translateY(-50%) rotate(-3deg)' }}
          >
            <motion.div
              className="cursor-pointer select-none relative"
              whileHover={{
                scale: 1.07,
                rotate: -5,
                filter: 'drop-shadow(0 14px 36px rgba(0,0,0,0.22))',
              }}
              initial={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.14))' }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              onClick={openArchive}
              title="View Archive"
            >
              <img src={lettersImg} alt="Letters archive" className="w-full h-auto block" draggable={false} />
              {archive.length > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center text-[#2e2820]"
                  style={{ top: '18%', right: '45%', background: '#c4b484', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
                >
                  {archive.length}
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* ─ Camera — right center ────────────────────────────── */}
          <div
            className="absolute z-20"
            style={{ right: '-11%', top: '52%', width: '34%', transform: 'translateY(-50%) rotate(8deg)' }}
          >
            <motion.div
              className="cursor-pointer select-none relative"
              whileHover={{
                scale: 1.07,
                rotate: 10,
                filter: currentItem
                  ? 'drop-shadow(0 0 22px rgba(196,180,132,0.75)) drop-shadow(0 14px 36px rgba(0,0,0,0.22))'
                  : 'drop-shadow(0 14px 36px rgba(0,0,0,0.22))',
              }}
              initial={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.16))' }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              onClick={handleCamera}
              title="View photo archive"
            >
              <img src={cameraImg} alt="Vintage camera" className="w-full h-auto block" draggable={false} />
              {/* Pulse glow when photographs are ready */}
              {photoCount > 0 && (
                <motion.div
                  className="absolute inset-0 rounded pointer-events-none"
                  animate={{ opacity: [0, 0.18, 0] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                  style={{ background: 'radial-gradient(circle, #c4b484 0%, transparent 65%)' }}
                />
              )}
              {photoCount > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center text-[#2e2820]"
                  style={{ background: '#c4b484', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
                >
                  {photoCount}
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* ─ Typewriter — center bottom ────────────────────────── */}
          <div
            className="absolute z-10"
            style={{ left: '51.5%', bottom: '-8%', width: '94%', transform: 'translateX(-50%)' }}
            onMouseEnter={() => setHoverTW(true)}
            onMouseLeave={() => setHoverTW(false)}
          >
            <motion.div
              className="cursor-pointer select-none relative"
              whileHover={{ scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 220, damping: 28 }}
              onClick={() => setShowTyping(true)}
            >
              <img
                src={typewriterImg}
                alt="Typewriter — click to write"
                className="w-full h-auto block"
                draggable={false}
              />
              {/* Paper area hint */}
              <AnimatePresence>
                {hoverTW && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="absolute inset-x-0 pointer-events-none flex items-center justify-center"
                    style={{ top: '16%', paddingRight: '4.5%' }}
                  >
                    <span
                      className="text-[11px] md:text-[13px] tracking-[0.3em] uppercase text-[#42372d] font-semibold"
                      style={{ fontFamily: FONT }}
                    >
                      click to write
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* ─ Generating spinner overlay ────────────────────────── */}
          <AnimatePresence>
            {busyTelegram && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4"
                style={{ background: 'rgba(255,250,239,0.86)', backdropFilter: 'blur(6px)' }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
                  className="w-9 h-9 rounded-full border-2"
                  style={{ borderColor: '#c4b484', borderTopColor: '#2e2820' }}
                />
                <p
                  className="text-[11px] tracking-[0.32em] uppercase text-[#5a4c3c]"
                  style={{ fontFamily: FONT }}
                >
                  Transmitting to 1973…
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ─ Camera flash ──────────────────────────────────────── */}
          <AnimatePresence>
            {flash && (
              <motion.div
                initial={{ opacity: 0.75 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.36 }}
                className="absolute inset-0 z-40 pointer-events-none"
                style={{ background: 'white' }}
              />
            )}
          </AnimatePresence>

          {/* ─ Error toast ───────────────────────────────────────── */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded text-[11.5px] tracking-wider cursor-pointer"
                style={{
                  background: '#2e2820',
                  color: '#faf8f0',
                  fontFamily: MONO,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
                }}
                onClick={() => setError(null)}
              >
                ⚠ {error} — click to dismiss
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ═══ Modals ═══ */}
      <AnimatePresence>
        {showTyping && (
          <TypingModal
            onSubmit={handleSubmit}
            onClose={() => !busyTelegram && setShowTyping(false)}
            busy={busyTelegram}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTelegram && currentItem && (
          <TelegramModal
            item={currentItem}
            onClose={closeTelegram}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showArchive && (
          <ArchiveModal
            items={archive}
            onClose={closeArchive}
            photoMode={archivePhotoMode}
            onDevelopPhoto={handleDevelopPhoto}
            onDeleteItem={handleDeleteArchiveItem}
            developingId={developingId}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSimulation && (
          <ConscienceSimulation
            onClose={() => setShowSimulation(false)}
            onComplete={(newItem) => {
              const newArchive = [newItem, ...archive];
              setArchive(newArchive);
              localStorage.setItem('t73_archive', JSON.stringify(newArchive));
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
