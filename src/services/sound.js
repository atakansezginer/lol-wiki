// small sound effects made with the Web Audio API, no audio files needed
let ctx = null
let muted = false

function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

export function setMuted(value) {
  muted = value
}

// short metallic click when you hover / pick a champion
export function playSelect() {
  if (muted) return
  const ac = audio()
  const now = ac.currentTime
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(1800, now)
  osc.frequency.exponentialRampToValueAtTime(900, now + 0.08)
  gain.gain.setValueAtTime(0.12, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1)
  osc.connect(gain).connect(ac.destination)
  osc.start(now)
  osc.stop(now + 0.1)
}

// timer tick for the last seconds
export function playTick() {
  if (muted) return
  const ac = audio()
  const now = ac.currentTime
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = 'square'
  osc.frequency.value = 600
  gain.gain.setValueAtTime(0.05, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05)
  osc.connect(gain).connect(ac.destination)
  osc.start(now)
  osc.stop(now + 0.05)
}

// the big lock in sound: deep boom + hextech shimmer + whoosh
export function playLockIn() {
  if (muted) return
  const ac = audio()
  const now = ac.currentTime

  // 1. deep boom
  const boom = ac.createOscillator()
  const boomGain = ac.createGain()
  boom.type = 'sine'
  boom.frequency.setValueAtTime(160, now)
  boom.frequency.exponentialRampToValueAtTime(35, now + 0.8)
  boomGain.gain.setValueAtTime(0.7, now)
  boomGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2)
  boom.connect(boomGain).connect(ac.destination)
  boom.start(now)
  boom.stop(now + 1.2)

  // 2. shimmer: a golden chord that fades out slowly
  ;[523, 659, 784, 1046, 1318].forEach((freq, i) => {
    const osc = ac.createOscillator()
    const gain = ac.createGain()
    osc.type = 'triangle'
    osc.frequency.value = freq
    osc.detune.value = (i % 2 ? 1 : -1) * 8
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(0.06, now + 0.05 + i * 0.03)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.2)
    osc.connect(gain).connect(ac.destination)
    osc.start(now)
    osc.stop(now + 2.2)
  })

  // 3. whoosh: filtered white noise going up
  const length = ac.sampleRate * 0.7
  const buffer = ac.createBuffer(1, length, ac.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1
  const noise = ac.createBufferSource()
  noise.buffer = buffer
  const filter = ac.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(400, now)
  filter.frequency.exponentialRampToValueAtTime(5000, now + 0.6)
  const noiseGain = ac.createGain()
  noiseGain.gain.setValueAtTime(0.25, now)
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7)
  noise.connect(filter).connect(noiseGain).connect(ac.destination)
  noise.start(now)
}

// short "correct" and "wrong" sounds for the guessing game
export function playCorrect() {
  if (muted) return
  const ac = audio()
  const now = ac.currentTime
  ;[659, 988].forEach((freq, i) => {
    const osc = ac.createOscillator()
    const gain = ac.createGain()
    osc.type = 'triangle'
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0.15, now + i * 0.1)
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.4)
    osc.connect(gain).connect(ac.destination)
    osc.start(now + i * 0.1)
    osc.stop(now + i * 0.1 + 0.4)
  })
}

export function playWrong() {
  if (muted) return
  const ac = audio()
  const now = ac.currentTime
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = 'sawtooth'
  osc.frequency.setValueAtTime(200, now)
  osc.frequency.exponentialRampToValueAtTime(80, now + 0.3)
  gain.gain.setValueAtTime(0.1, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35)
  osc.connect(gain).connect(ac.destination)
  osc.start(now)
  osc.stop(now + 0.35)
}
