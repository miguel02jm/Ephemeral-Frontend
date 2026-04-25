import React, { useState, useRef, useEffect } from "react";
import { Mic, Square, Play, Pause, Trash2, Upload } from "lucide-react";
import RippleEffectButton from "../../../components/shadcn-studio/button/RippleEffectButton";
import { useTranslation } from "react-i18next";
import {
  AudioPlayer,
  AudioPlayerControlBar,
  AudioPlayerDurationDisplay,
  AudioPlayerElement,
  AudioPlayerMuteButton,
  AudioPlayerPlayButton,
  AudioPlayerSeekBackwardButton,
  AudioPlayerSeekForwardButton,
  AudioPlayerTimeDisplay,
  AudioPlayerTimeRange,
} from "@/components/ai-elements/audio-player";

interface AudioRecorderInlineProps {
  onAudioSave: (audioBlob: Blob, fileName: string) => void;
}

export default function AudioRecorderInline({
  onAudioSave,
}: AudioRecorderInlineProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [fileName, setFileName] = useState("");

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      if (audioContextRef.current) audioContextRef.current.close();
    };
  }, []);

  const setupAudioAnalyser = (stream: MediaStream) => {
    audioContextRef.current = new (
      window.AudioContext || (window as any).webkitAudioContext
    )();
    analyserRef.current = audioContextRef.current.createAnalyser();
    const source = audioContextRef.current.createMediaStreamSource(stream);
    source.connect(analyserRef.current);
    analyserRef.current.fftSize = 256;

    const updateLevel = () => {
      if (!analyserRef.current) return;
      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef.current.getByteFrequencyData(dataArray);
      animationRef.current = requestAnimationFrame(updateLevel);
    };
    updateLevel();
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const generatedName = `recording-${new Date().getTime()}.webm`;
        const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
        setFileName(generatedName);
        onAudioSave(blob, generatedName);
        stream.getTracks().forEach((track) => track.stop());
        if (audioContextRef.current) audioContextRef.current.close();
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
      };

      setupAudioAnalyser(stream);
      mediaRecorderRef.current.start();
      setIsRecording(true);
      setIsPaused(false);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      alert(t("common.mic_access_error"));
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume();
        timerRef.current = setInterval(() => {
          setRecordingTime((prev) => prev + 1);
        }, 1000);
      } else {
        mediaRecorderRef.current.pause();
        if (timerRef.current) clearInterval(timerRef.current);
      }
      setIsPaused(!isPaused);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("audio/")) {
      alert(t("common.audio_file_invalid"));
      return;
    }

    const url = URL.createObjectURL(file);
    setAudioURL(url);
    setFileName(file.name);
    setRecordingTime(0);
    onAudioSave(file, file.name);
  };

  const deleteRecording = () => {
    setAudioURL(null);
    setRecordingTime(0);
    setFileName("");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="flex min-h-[200px] flex-col rounded-md border border-border bg-surface-page/95 p-4 text-foreground shadow-floating">
      <div className="flex justify-start items-center mb-3">
        {!isRecording && !audioURL && (
          <div className="flex gap-2">
            <RippleEffectButton
              type="button"
              onClick={startRecording}
              icon={<Mic size={16} />}
              className="h-10 w-10 rounded-md border border-border bg-brand-dark text-text-inverted transition-colors hover:bg-brand-dark/90"
            />
            <RippleEffectButton
              type="button"
              onClick={() => fileInputRef.current?.click()}
              icon={<Upload size={16} />}
              className="h-10 w-10 rounded-md border border-border bg-surface-page/95 text-foreground transition-colors hover:bg-surface-quiet hover:text-brand-orange"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        )}
        {audioURL && (
          <div className="flex gap-2">
            <RippleEffectButton
              type="button"
              onClick={deleteRecording}
              icon={<Trash2 size={16} />}
              className="h-10 w-10 rounded-md border border-rose-400/30 bg-rose-500/10 text-rose-300 transition-colors hover:bg-rose-500/20 hover:text-rose-200"
            />
          </div>
        )}
      </div>

      <div className="flex-1 flex items-center justify-center">
        {!isRecording && !audioURL && (
          <p className="px-4 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary">
            {t("speaker.voice_placeholder")}
          </p>
        )}

        {isRecording && (
          <div className="w-full">
            <div className="text-center mb-3">
              <div className="font-heading text-4xl font-black uppercase tracking-[0.14em] text-foreground">
                {formatTime(recordingTime)}
              </div>
              <div className="flex items-center justify-center gap-2 mt-1">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary">
                  {isPaused
                    ? t("common.recording_paused")
                    : t("common.recording_active")}
                </span>
              </div>
            </div>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={pauseRecording}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface-page/95 text-foreground transition-transform hover:scale-105 hover:bg-surface-quiet active:scale-95"
              >
                {isPaused ? <Play size={20} /> : <Pause size={20} />}
              </button>
              <button
                type="button"
                onClick={stopRecording}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-rose-400/30 bg-rose-500/10 text-rose-300 transition-transform hover:scale-105 hover:bg-rose-500/20 hover:text-rose-200 active:scale-95"
              >
                <Square size={24} />
              </button>
            </div>
          </div>
        )}

        {audioURL && (
          <div className="flex flex-col items-center gap-2 w-full">
            <div className="max-w-[280px] truncate text-center font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary">
              {fileName}
            </div>
            <AudioPlayer>
              <AudioPlayerElement src={audioURL} />
              <AudioPlayerControlBar>
                <AudioPlayerSeekBackwardButton />
                <AudioPlayerPlayButton />
                <AudioPlayerSeekForwardButton />
                <AudioPlayerTimeDisplay />
                <AudioPlayerTimeRange />
                <AudioPlayerDurationDisplay />
                <AudioPlayerMuteButton />
              </AudioPlayerControlBar>
            </AudioPlayer>
          </div>
        )}
      </div>
    </div>
  );
}
