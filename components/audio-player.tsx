"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Bell, Search, Settings } from "lucide-react"
import { LibraryNav } from "@/components/library-nav"
import { NowPlaying } from "@/components/now-playing"
import { Playlist } from "@/components/playlist"
import { tracks } from "@/lib/tracks"

export function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [index, setIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.75)
  const [muted, setMuted] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState<"off" | "all" | "one">("off")
  const [liked, setLiked] = useState<Record<string, boolean>>({})

  const track = tracks[index]

  // Keep the element volume in sync with UI state
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
    audio.muted = muted
  }, [volume, muted])

  const playTrack = useCallback((nextIndex: number) => {
    setIndex(nextIndex)
    setCurrentTime(0)
    setIsPlaying(true)
  }, [])

  const nextIndex = useCallback(() => {
    if (shuffle && tracks.length > 1) {
      let candidate = index
      while (candidate === index) candidate = Math.floor(Math.random() * tracks.length)
      return candidate
    }
    return (index + 1) % tracks.length
  }, [index, shuffle])

  const handleNext = useCallback(() => playTrack(nextIndex()), [nextIndex, playTrack])

  const handlePrev = useCallback(() => {
    const audio = audioRef.current
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0
      setCurrentTime(0)
      return
    }
    playTrack((index - 1 + tracks.length) % tracks.length)
  }, [index, playTrack])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      void audio.play().catch((error) => {
        console.log("[v0] play failed:", error)
        setIsPlaying(false)
      })
    } else {
      audio.pause()
    }
  }, [])

  // Load + autoplay whenever the selected track changes
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !isPlaying) return
    void audio.play().catch((error) => {
      console.log("[v0] autoplay blocked:", error)
      setIsPlaying(false)
    })
  }, [index, isPlaying])

  const handleSeek = useCallback((time: number) => {
    const audio = audioRef.current
    setCurrentTime(time)
    if (audio) audio.currentTime = time
  }, [])

  const handleEnded = useCallback(() => {
    const audio = audioRef.current
    if (repeat === "one" && audio) {
      audio.currentTime = 0
      void audio.play()
      return
    }
    const isLast = index === tracks.length - 1
    if (isLast && repeat === "off" && !shuffle) {
      setIsPlaying(false)
      setCurrentTime(0)
      return
    }
    handleNext()
  }, [handleNext, index, repeat, shuffle])

  // Space bar toggles playback
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return
      if (event.code === "Space") {
        event.preventDefault()
        togglePlay()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [togglePlay])

  return (
    <div className="mx-auto grid min-h-dvh w-full max-w-[1400px] grid-cols-1 lg:grid-cols-[13rem_minmax(0,1fr)_20rem] xl:grid-cols-[15rem_minmax(0,1fr)_22rem]">
      <div className="hidden lg:block">
        <LibraryNav />
      </div>

      <main className="flex flex-col gap-8 p-5 sm:p-8">
        <div className="flex items-center gap-3">
          <label className="relative flex-1">
            <span className="sr-only">Search songs and artists</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search for songs, artists..."
              className="h-10 w-full rounded-full bg-secondary/70 pr-4 pl-9 text-sm placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            />
          </label>
          <button
            type="button"
            aria-label="Notifications"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary/70 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Bell className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Settings"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary/70 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Settings className="size-4" aria-hidden="true" />
          </button>
        </div>

        <Playlist
          tracks={tracks}
          currentId={track.id}
          isPlaying={isPlaying}
          onSelect={playTrack}
        />
      </main>

      <NowPlaying
        track={track}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        muted={muted}
        shuffle={shuffle}
        repeat={repeat}
        liked={Boolean(liked[track.id])}
        onTogglePlay={togglePlay}
        onSeek={handleSeek}
        onVolumeChange={(value) => {
          setVolume(value)
          if (value > 0) setMuted(false)
        }}
        onToggleMute={() => setMuted((prev) => !prev)}
        onNext={handleNext}
        onPrev={handlePrev}
        onToggleShuffle={() => setShuffle((prev) => !prev)}
        onCycleRepeat={() =>
          setRepeat((prev) => (prev === "off" ? "all" : prev === "all" ? "one" : "off"))
        }
        onToggleLike={() => setLiked((prev) => ({ ...prev, [track.id]: !prev[track.id] }))}
      />

      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
      />
    </div>
  )
}
