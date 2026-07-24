"use client"

import Image from "next/image"
import {
  Heart,
  MoreHorizontal,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { formatTime, type Track } from "@/lib/tracks"
import { cn } from "@/lib/utils"

type NowPlayingProps = {
  track: Track
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  muted: boolean
  shuffle: boolean
  repeat: "off" | "all" | "one"
  liked: boolean
  onTogglePlay: () => void
  onSeek: (time: number) => void
  onVolumeChange: (volume: number) => void
  onToggleMute: () => void
  onNext: () => void
  onPrev: () => void
  onToggleShuffle: () => void
  onCycleRepeat: () => void
  onToggleLike: () => void
}

function toSingle(value: number | readonly number[]) {
  return Array.isArray(value) ? value[0] : (value as number)
}

export function NowPlaying({
  track,
  isPlaying,
  currentTime,
  duration,
  volume,
  muted,
  shuffle,
  repeat,
  liked,
  onTogglePlay,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onNext,
  onPrev,
  onToggleShuffle,
  onCycleRepeat,
  onToggleLike,
}: NowPlayingProps) {
  const VolumeIcon = muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2
  const RepeatIcon = repeat === "one" ? Repeat1 : Repeat

  return (
    <aside
      aria-label="Now playing"
      className="flex h-full flex-col gap-6 border-t border-border bg-sidebar p-5 lg:border-t-0 lg:border-l lg:p-6"
    >
      <div className="mx-auto flex w-full max-w-64 flex-col gap-5 lg:max-w-none">
        <Image
          src={track.cover || "/placeholder.svg"}
          alt={`${track.album} album cover`}
          width={400}
          height={400}
          className="aspect-square w-full rounded-xl object-cover shadow-xl"
        />
        <div className="flex flex-col gap-1 text-center">
          <h2 className="truncate text-lg font-semibold tracking-tight">{track.title}</h2>
          <p className="truncate text-sm text-muted-foreground">{track.artist}</p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Slider
          aria-label="Seek"
          value={Math.min(currentTime, duration || 0)}
          min={0}
          max={duration || 100}
          step={1}
          onValueChange={(value) => onSeek(toSingle(value))}
          className="[&_[data-slot=slider-range]]:bg-accent [&_[data-slot=slider-thumb]]:bg-accent [&_[data-slot=slider-thumb]]:border-accent"
        />
        <div className="flex items-center justify-between text-xs text-muted-foreground tabular-nums">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <IconButton label="Shuffle" active={shuffle} onClick={onToggleShuffle}>
          <Shuffle className="size-4" aria-hidden="true" />
        </IconButton>
        <IconButton label="Previous track" onClick={onPrev}>
          <SkipBack className="size-5 fill-current" aria-hidden="true" />
        </IconButton>
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
          className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar focus-visible:outline-none active:scale-95"
        >
          {isPlaying ? (
            <Pause className="size-5 fill-current" aria-hidden="true" />
          ) : (
            <Play className="size-5 translate-x-px fill-current" aria-hidden="true" />
          )}
        </button>
        <IconButton label="Next track" onClick={onNext}>
          <SkipForward className="size-5 fill-current" aria-hidden="true" />
        </IconButton>
        <IconButton
          label={`Repeat: ${repeat}`}
          active={repeat !== "off"}
          onClick={onCycleRepeat}
        >
          <RepeatIcon className="size-4" aria-hidden="true" />
        </IconButton>
      </div>

      <div className="flex items-center gap-3 rounded-lg bg-secondary/60 px-3 py-2.5">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? "Unmute" : "Mute"}
          className="text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
        >
          <VolumeIcon className="size-4" aria-hidden="true" />
        </button>
        <Slider
          aria-label="Volume"
          value={muted ? 0 : volume}
          min={0}
          max={1}
          step={0.01}
          onValueChange={(value) => onVolumeChange(toSingle(value))}
          className="flex-1"
        />
        <span className="w-8 text-right text-xs text-muted-foreground tabular-nums">
          {Math.round((muted ? 0 : volume) * 100)}
        </span>
      </div>

      <div className="mt-auto flex items-center justify-between rounded-lg bg-secondary/60 px-4 py-2.5">
        <IconButton label={liked ? "Remove from favorites" : "Add to favorites"} onClick={onToggleLike}>
          <Heart className={cn("size-4", liked && "fill-accent text-accent")} aria-hidden="true" />
        </IconButton>
        <p className="truncate text-xs text-muted-foreground">{track.album}</p>
        <IconButton label="More options">
          <MoreHorizontal className="size-4" aria-hidden="true" />
        </IconButton>
      </div>
    </aside>
  )
}

function IconButton({
  label,
  children,
  onClick,
  active,
}: {
  label: string
  children: React.ReactNode
  onClick?: () => void
  active?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active === undefined ? undefined : active}
      className={cn(
        "flex size-9 items-center justify-center rounded-full transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none",
        active ? "text-accent" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  )
}
