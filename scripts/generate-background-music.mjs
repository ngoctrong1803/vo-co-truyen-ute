import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const sampleRate = 22050
const beatSeconds = 0.75
const melody = [72, 76, 79, 76, 69, 72, 76, 72, 65, 69, 72, 69, 67, 71, 74, 71, 72, 76, 79, 76, 67, 71, 74, 67]
const chords = [[48, 52, 55], [45, 48, 52], [41, 45, 48], [43, 47, 50], [48, 52, 55], [43, 47, 50]]
const duration = melody.length * beatSeconds
const samples = new Float32Array(Math.round(duration * sampleRate))
const frequency = (midi) => 440 * 2 ** ((midi - 69) / 12)

for (let noteIndex = 0; noteIndex < melody.length; noteIndex += 1) {
  const start = Math.round(noteIndex * beatSeconds * sampleRate)
  const noteLength = Math.round(beatSeconds * .93 * sampleRate)
  const hz = frequency(melody[noteIndex])

  for (let i = 0; i < noteLength && start + i < samples.length; i += 1) {
    const age = i / sampleRate
    const envelope = (1 - Math.exp(-age * 35)) * Math.exp(-age * 3.7)
    const phase = 2 * Math.PI * hz * age
    samples[start + i] += envelope * (Math.sin(phase) * .17 + Math.sin(phase * 2) * .045)
  }
}

for (let chordIndex = 0; chordIndex < chords.length; chordIndex += 1) {
  const start = Math.round(chordIndex * beatSeconds * 4 * sampleRate)
  const length = Math.round(beatSeconds * 4 * sampleRate)

  for (let i = 0; i < length && start + i < samples.length; i += 1) {
    const age = i / sampleRate
    const envelope = Math.min(1, age / .65, (length / sampleRate - age) / .65)
    const chordSound = chords[chordIndex].reduce((sum, midi) => sum + Math.sin(2 * Math.PI * frequency(midi) * age), 0)
    samples[start + i] += chordSound * envelope * .025
  }
}

const delay = Math.round(sampleRate * .27)
for (let i = delay; i < samples.length; i += 1) samples[i] += samples[i - delay] * .13

const output = Buffer.alloc(44 + samples.length * 2)
output.write('RIFF', 0)
output.writeUInt32LE(output.length - 8, 4)
output.write('WAVEfmt ', 8)
output.writeUInt32LE(16, 16)
output.writeUInt16LE(1, 20)
output.writeUInt16LE(1, 22)
output.writeUInt32LE(sampleRate, 24)
output.writeUInt32LE(sampleRate * 2, 28)
output.writeUInt16LE(2, 32)
output.writeUInt16LE(16, 34)
output.write('data', 36)
output.writeUInt32LE(samples.length * 2, 40)

for (let i = 0; i < samples.length; i += 1) {
  const fade = Math.min(1, i / (sampleRate * .2), (samples.length - 1 - i) / (sampleRate * .3))
  const value = Math.max(-1, Math.min(1, samples[i] * fade))
  output.writeInt16LE(Math.round(value * 32767), 44 + i * 2)
}

const outputUrl = new URL('../public/audio/nhac-nen.wav', import.meta.url)
mkdirSync(fileURLToPath(new URL('../public/audio/', import.meta.url)), { recursive: true })
writeFileSync(fileURLToPath(outputUrl), output)
