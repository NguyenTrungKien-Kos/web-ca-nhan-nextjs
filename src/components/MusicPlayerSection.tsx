"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Music, Pause, Play } from "lucide-react";
import type { Song } from "@/types/portfolio";

type CardPosition = "active" | "prev" | "next" | "hidden";

interface MusicPlayerSectionProps {
  songs: Song[];
}

const CARD_POSITION_STYLES: Record<CardPosition, CSSProperties> = {
  active: {
    transform: "translateX(0) scale(1) translateZ(0)",
    opacity: 1,
    zIndex: 3,
  },
  prev: {
    transform: "translateX(-55%) scale(0.8) translateZ(-100px)",
    opacity: 0.5,
    zIndex: 2,
  },
  next: {
    transform: "translateX(55%) scale(0.8) translateZ(-100px)",
    opacity: 0.5,
    zIndex: 2,
  },
  hidden: {
    transform: "translateX(0) scale(0.7) translateZ(-200px)",
    opacity: 0,
    zIndex: 1,
    pointerEvents: "none",
  },
};

function getCardPosition(
  index: number,
  currentIndex: number,
  totalSongs: number,
): CardPosition {
  if (index === currentIndex) return "active";
  if (index === (currentIndex - 1 + totalSongs) % totalSongs) return "prev";
  if (index === (currentIndex + 1) % totalSongs) return "next";
  return "hidden";
}

export default function MusicPlayerSection({ songs }: MusicPlayerSectionProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [failedCoverIds, setFailedCoverIds] = useState<Record<string, boolean>>({});
  const audioRef = useRef<HTMLAudioElement>(null);

  const totalSongs = songs.length;
  const currentSong = songs[currentIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || totalSongs === 0) return;

    let isCancelled = false;

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((error: unknown) => {
          const isAbortError =
            error instanceof DOMException && error.name === "AbortError";
          if (!isCancelled && !isAbortError) {
            setIsPlaying(false);
          }
        });
      }
    } else {
      audio.pause();
    }

    return () => {
      isCancelled = true;
    };
  }, [currentIndex, isPlaying, totalSongs]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || totalSongs === 0) return;

    const handleEnded = () => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSongs);
    };

    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
    };
  }, [totalSongs]);

  if (!currentSong) {
    return null;
  }

  const handlePrevSong = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSongs) % totalSongs);
  };

  const handleNextSong = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSongs);
  };

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleSelectSong = (index: number) => {
    setCurrentIndex(index);
  };

  const handleCoverError = (songId: string) => {
    setFailedCoverIds((prev) =>
      prev[songId] ? prev : { ...prev, [songId]: true },
    );
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrevSong();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNextSong();
    } else if (event.key === " " && event.target === event.currentTarget) {
      // Prevent double-toggling when a nested <button> handles Space natively.
      event.preventDefault();
      handleTogglePlay();
    }
  };

  return (
    <section
      id="music-player-section"
      aria-labelledby="music-section-heading"
      className="text-center"
    >
      <h2
        id="music-section-heading"
        className="mb-8 text-2xl font-bold tracking-tight text-[#f9f9f9] sm:text-3xl"
      >
        Songs I like
      </h2>

      <div
        role="region"
        aria-label="Music player"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 px-4 py-8 shadow-lg backdrop-blur-[2px] sm:px-8"
      >
        <div
          className="relative mx-auto flex h-44 max-w-3xl items-center justify-center gap-2 sm:h-64 sm:gap-8"
          style={{ perspective: "1000px" }}
        >
          <button
            type="button"
            onClick={handlePrevSong}
            aria-label="Previous song"
            className="z-10 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-300/30 bg-[#1b073d]/85 text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <div
            className="relative h-28 w-44 shrink-0 sm:h-[225px] sm:w-[400px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {songs.map((song, index) => {
              const position = getCardPosition(index, currentIndex, totalSongs);
              const hasFailed = Boolean(failedCoverIds[song.id]);

              return (
                <div
                  key={song.id}
                  aria-hidden={position !== "active"}
                  style={CARD_POSITION_STYLES[position]}
                  className="absolute inset-0 overflow-hidden rounded-xl border border-slate-300/25 bg-[#270d54] shadow-[0_10px_30px_rgba(0,0,0,0.7)] transition-all duration-500 ease-out motion-reduce:transition-none"
                >
                  {hasFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-[#f9f9f9]">
                      <Music
                        className="h-10 w-10 text-[#cb41c6]"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold">
                        {song.title}
                      </span>
                    </div>
                  ) : (
                    <Image
                      src={song.cover}
                      alt={`${song.title} by ${song.artist} cover`}
                      width={400}
                      height={225}
                      onError={() => handleCoverError(song.id)}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNextSong}
            aria-label="Next song"
            className="z-10 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-300/30 bg-[#1b073d]/85 text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 flex flex-col items-center gap-4">
          <p className="text-xs font-medium tracking-wider text-[#f0abfc] uppercase">
            Track {currentIndex + 1} of {totalSongs}
          </p>

          <h3
            aria-live="polite"
            className="text-lg font-bold tracking-wider text-[#f9f9f9] uppercase sm:text-xl"
          >
            {currentSong.title} - {currentSong.artist}
          </h3>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-pressed={isPlaying}
            aria-label={
              isPlaying
                ? `Pause ${currentSong.title} by ${currentSong.artist}`
                : `Play ${currentSong.title} by ${currentSong.artist}`
            }
            className="inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-[#f9f9f9] text-[#f9f9f9] transition-all duration-300 hover:scale-110 hover:border-[#cb41c6] hover:bg-[#a21caf] hover:text-white"
          >
            {isPlaying ? (
              <Pause className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-6 w-6" aria-hidden="true" />
            )}
          </button>

          <ul
            aria-label="Playlist tracks"
            className="mt-2 flex flex-wrap items-center justify-center gap-2"
          >
            {songs.map((song, index) => {
              const isSelected = index === currentIndex;

              return (
                <li key={song.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectSong(index)}
                    aria-current={isSelected ? "true" : undefined}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      isSelected
                        ? "border-[#e879f9] bg-[#a21caf] text-white"
                        : "border-slate-300/30 bg-[#270d54]/80 text-[#f9f9f9] hover:border-[#cb41c6] hover:text-[#f0abfc]"
                    }`}
                  >
                    {index + 1}. {song.title}
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="text-xs text-[#f9f9f9]/80">
            Tip: Focus the player and press Left/Right arrow keys to switch
            tracks or Space to play/pause.
          </p>
        </div>

        <audio ref={audioRef} src={currentSong.audio} preload="metadata" />
      </div>
    </section>
  );
}