export type Track = {
  id: string
  title: string
  artist: string
  album: string
  cover: string
  src: string
  /** Fallback duration label used before metadata loads */
  duration: string
}

export const album = {
  title: "Digital Ethereal",
  artist: "Lumina Collective",
  year: 2024,
  cover: "/albums/digital-ethereal.png",
}

export const tracks: Track[] = [
  {
    id: "1",
    title: "Neon Horizon",
    artist: "Lumina Collective",
    album: "Digital Ethereal",
    cover: "/albums/digital-ethereal.png",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "3:42",
  },
  {
    id: "2",
    title: "Silica Waves",
    artist: "Lumina Collective",
    album: "Digital Ethereal",
    cover: "/albums/digital-ethereal.png",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "4:15",
  },
  {
    id: "3",
    title: "Fractal Dream",
    artist: "Lumina Collective",
    album: "Digital Ethereal",
    cover: "/albums/after-hours.png",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "3:58",
  },
  {
    id: "4",
    title: "Velocity Zero",
    artist: "Lumina Collective",
    album: "Digital Ethereal",
    cover: "/albums/after-hours.png",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: "5:10",
  },
  {
    id: "5",
    title: "Prism Shift",
    artist: "Lumina Collective",
    album: "Digital Ethereal",
    cover: "/albums/late-night-jazz.png",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    duration: "2:45",
  },
  {
    id: "6",
    title: "Echo Chamber",
    artist: "Lumina Collective",
    album: "Digital Ethereal",
    cover: "/albums/late-night-jazz.png",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    duration: "4:32",
  },
]

export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00"
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, "0")}`
}
