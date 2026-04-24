"use client";

import type { Experimental_SpeechResult as SpeechResult } from "ai";
import type { ComponentProps, CSSProperties } from "react";

import { cn } from "@/core/lib/utils";
import {
  MediaControlBar,
  MediaController,
  MediaDurationDisplay,
  MediaMuteButton,
  MediaPlayButton,
  MediaSeekBackwardButton,
  MediaSeekForwardButton,
  MediaTimeDisplay,
  MediaTimeRange,
  MediaVolumeRange,
} from "media-chrome/react";

export type AudioPlayerProps = Omit<
  ComponentProps<typeof MediaController>,
  "audio"
>;

export const AudioPlayer = ({
  children,
  style,
  ...props
}: AudioPlayerProps) => (
  <MediaController
    audio
    data-slot="audio-player"
    style={
      {
        "--media-background-color": "transparent",
        "--media-button-icon-height": "1.25rem",
        "--media-button-icon-width": "1.25rem",
        "--media-control-background": "transparent",
        "--media-control-hover-background": "transparent",
        "--media-control-padding": "0",
        "--media-font": "var(--font-sans)",
        "--media-font-size": "10px",
        "--media-icon-color": "var(--foreground)",
        "--media-preview-time-background": "var(--color-background)",
        "--media-preview-time-border-radius": "0",
        "--media-preview-time-text-shadow": "none",
        "--media-primary-color": "var(--foreground)",
        "--media-range-bar-color": "var(--foreground)",
        "--media-range-track-background": "rgba(255, 255, 255, 0.15)",
        "--media-secondary-color": "transparent",
        "--media-text-color": "var(--foreground)",
        "--media-tooltip-arrow-display": "none",
        "--media-tooltip-background": "var(--color-background)",
        "--media-tooltip-border-radius": "0",
        ...style,
      } as CSSProperties
    }
    {...props}
  >
    {children}
  </MediaController>
);

export type AudioPlayerElementProps = Omit<ComponentProps<"audio">, "src"> &
  (
    | {
        data: SpeechResult["audio"];
      }
    | {
        src: string;
      }
  );

export const AudioPlayerElement = ({ ...props }: AudioPlayerElementProps) => (
  <audio
    data-slot="audio-player-element"
    slot="media"
    src={
      "src" in props
        ? props.src
        : `data:${props.data.mediaType};base64,${props.data.base64}`
    }
    {...props}
  />
);

export type AudioPlayerControlBarProps = ComponentProps<typeof MediaControlBar>;

export const AudioPlayerControlBar = ({
  children,
  className,
  ...props
}: AudioPlayerControlBarProps) => (
  <MediaControlBar className={cn("flex flex-row items-center gap-2", className)} data-slot="audio-player-control-bar" {...props}>
    {children}
  </MediaControlBar>
);

export type AudioPlayerPlayButtonProps = ComponentProps<typeof MediaPlayButton>;

export const AudioPlayerPlayButton = ({
  className,
  ...props
}: AudioPlayerPlayButtonProps) => (
  <MediaPlayButton
    className={cn(
      "w-12 h-12 flex items-center justify-center rounded-md border border-border bg-surface-page/95 text-foreground transition-all cursor-pointer hover:bg-surface-quiet hover:text-brand-orange",
      className
    )}
    data-slot="audio-player-play-button"
    {...props}
  />
);

export type AudioPlayerSeekBackwardButtonProps = ComponentProps<
  typeof MediaSeekBackwardButton
>;

export const AudioPlayerSeekBackwardButton = ({
  seekOffset = 10,
  className,
  ...props
}: AudioPlayerSeekBackwardButtonProps) => (
  <MediaSeekBackwardButton
    className={cn("bg-transparent text-foreground hover:opacity-70 transition-opacity cursor-pointer", className)}
    data-slot="audio-player-seek-backward-button"
    seekOffset={seekOffset}
    {...props}
  />
);

export type AudioPlayerSeekForwardButtonProps = ComponentProps<
  typeof MediaSeekForwardButton
>;

export const AudioPlayerSeekForwardButton = ({
  seekOffset = 10,
  className,
  ...props
}: AudioPlayerSeekForwardButtonProps) => (
  <MediaSeekForwardButton
    className={cn("bg-transparent text-foreground hover:opacity-70 transition-opacity cursor-pointer", className)}
    data-slot="audio-player-seek-forward-button"
    seekOffset={seekOffset}
    {...props}
  />
);

export type AudioPlayerTimeDisplayProps = ComponentProps<
  typeof MediaTimeDisplay
>;

export const AudioPlayerTimeDisplay = ({
  className,
  ...props
}: AudioPlayerTimeDisplayProps) => (
  <MediaTimeDisplay
    className={cn("tabular-nums text-[10px] font-bold text-foreground w-10 text-right font-mono bg-transparent", className)}
    data-slot="audio-player-time-display"
    {...props}
  />
);

export type AudioPlayerTimeRangeProps = ComponentProps<typeof MediaTimeRange>;

export const AudioPlayerTimeRange = ({
  className,
  ...props
}: AudioPlayerTimeRangeProps) => (
  <MediaTimeRange
    className={cn("w-full bg-transparent cursor-pointer rounded-none", className)}
    data-slot="audio-player-time-range"
    {...props}
  />
);

export type AudioPlayerDurationDisplayProps = ComponentProps<
  typeof MediaDurationDisplay
>;

export const AudioPlayerDurationDisplay = ({
  className,
  ...props
}: AudioPlayerDurationDisplayProps) => (
  <MediaDurationDisplay
    className={cn("tabular-nums text-[10px] font-bold text-text-secondary w-10 font-mono bg-transparent", className)}
    data-slot="audio-player-duration-display"
    {...props}
  />
);

export type AudioPlayerMuteButtonProps = ComponentProps<typeof MediaMuteButton>;

export const AudioPlayerMuteButton = ({
  className,
  ...props
}: AudioPlayerMuteButtonProps) => (
  <MediaMuteButton
    className={cn("bg-transparent text-text-secondary hover:text-foreground transition-colors p-0 cursor-pointer", className)}
    data-slot="audio-player-mute-button"
    {...props}
  />
);

export type AudioPlayerVolumeRangeProps = ComponentProps<
  typeof MediaVolumeRange
>;

export const AudioPlayerVolumeRange = ({
  className,
  ...props
}: AudioPlayerVolumeRangeProps) => (
  <MediaVolumeRange
    className={cn("w-full bg-transparent cursor-pointer rounded-none", className)}
    data-slot="audio-player-volume-range"
    {...props}
  />
);
