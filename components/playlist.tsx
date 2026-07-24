"use client"

import Image from "next/image"
import { Clock3, Play, AudioLines } from "lucide-react"
import { album, type Track } from "@/lib/tracks"
import { cn } from "@/lib/utils"

type PlaylistProps = {
  tracks: Track[]
  currentId: string
  isPlaying: boolean
  onSelect: (index: number) => void
}

export function Playlist({ tracks, currentId, isPlaying, onSelect }: PlaylistProps) {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:gap-6">
        <Image
          src={album.cover || "/placeholder.svg"}
          alt={`${album.title} album cover`}
          width={400}
          height={400}
          className="size-40 rounded-xl object-cover shadow-lg sm:size-44"
          priority
        />
        <div className="flex flex-col gap-3">
          <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
            Album · {album.year}
          </p>
          <h1 className="text-4xl leading-[0.95] font-bold tracking-tight text-balance sm:text-5xl">
            {album.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-muted-foreground">
            <span className="text-foreground">{album.artist}</span>
            <span className="flex items-center gap-2">
              <Clock3 className="size-3.5" aria-hidden="true" />
              {tracks.length} songs, 24 min
            </span>
          </div>
        </div>
      </header>

      <section aria-label="Playlist" className="flex flex-col">
        <div className="grid grid-cols-[1.5rem_1fr_auto] items-center gap-4 border-b border-border px-3 pb-2 text-xs text-muted-foreground sm:grid-cols-[1.5rem_1fr_1fr_auto]">
          <span aria-hidden="true">#</span>
          <span>Title</span>
          <span className="hidden sm:block">Artist</span>
          <Clock3 className="size-3.5 justify-self-end" aria-hidden="true" />
          <span className="sr-only">Duration</span>
        </div>

        <ul className="mt-1 flex flex-col">
          {tracks.map((track, index) => {
            const isCurrent = track.id === currentId
            return (
              <li key={track.id}>
                <button
                  type="button"
                  onClick={() => onSelect(index)}
                  aria-current={isCurrent ? "true" : undefined}
                  className={cn(
                    "group grid w-full grid-cols-[1.5rem_1fr_auto] items-center gap-4 rounded-md px-3 py-2.5 text-left transition-colors sm:grid-cols-[1.5rem_1fr_1fr_auto]",
                    isCurrent ? "bg-secondary" : "hover:bg-secondary/60",
                  )}
                >
                  <span className="flex size-6 items-center justify-center text-sm text-muted-foreground">
                    {isCurrent && isPlaying ? (
                      <AudioLines className="size-4 text-accent" aria-hidden="true" />
                    ) : (
                      <>
                        <span className="group-hover:hidden" aria-hidden="true">
                          {index + 1}
                        </span>
                        <Play className="hidden size-3.5 fill-current group-hover:block" aria-hidden="true" />
                      </>
                    )}
                  </span>
                  <span
                    className={cn(
                      "truncate text-sm font-medium",
                      isCurrent ? "text-accent" : "text-foreground",
                    )}
                  >
                    {track.title}
                  </span>
                  <span className="hidden truncate text-sm text-muted-foreground sm:block">
                    {track.artist}
                  </span>
                  <span className="justify-self-end text-sm text-muted-foreground tabular-nums">
                    {track.duration}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
