import React, { useState, useRef, useEffect } from "react";
import { Mic, Square, Play, Pause, Trash2, Upload } from "lucide-react";
import ButtonRippleEffect from "../../../components/shadcn-studio/button/ButtonRippleEffect";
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
      alert("No se pudo acceder al micrófono. Verifica los permisos.");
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
      alert("Por favor selecciona un archivo de audio válido");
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
    <div className="flex min-h-[200px] flex-col rounded-none border border-retro-ink/20 bg-retro-canvas/70 p-4 text-retro-ink">
      <div className="flex justify-start items-center mb-3">
        {!isRecording && !audioURL && (
          <div className="flex gap-2">
            <ButtonRippleEffect
              type="button"
              onClick={startRecording}
              icon={<Mic size={16} />}
              className="h-10 w-10 rounded-none border border-retro-ink bg-retro-ink text-retro-canvas hover:bg-retro-ink/90"
            />
            <ButtonRippleEffect
              type="button"
              onClick={() => fileInputRef.current?.click()}
              icon={<Upload size={16} />}
              className="h-10 w-10 rounded-none border border-retro-ink/45 bg-retro-canvas/90 text-retro-ink hover:bg-retro-ink/10 hover:text-retro-ink"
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
            <ButtonRippleEffect
              type="button"
              onClick={deleteRecording}
              icon={<Trash2 size={16} />}
              className="h-10 w-10 rounded-none border border-rose-400/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 hover:text-rose-200"
            />
          </div>
        )}
      </div>

      <div className="flex-1 flex items-center justify-center">
        {!isRecording && !audioURL && (
          <p className="px-4 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-retro-ink/60">
            {t("speaker.voice_placeholder")}
          </p>
        )}

        {isRecording && (
          <div className="w-full">
            <div className="text-center mb-3">
              <div className="font-heading text-4xl font-black tracking-[0.14em] uppercase text-retro-ink">
                {formatTime(recordingTime)}
              </div>
              <div className="flex items-center justify-center gap-2 mt-1">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-retro-ink/70">
                  {isPaused ? "Pausado" : "Grabando"}
                </span>
              </div>
            </div>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={pauseRecording}
                className="flex h-10 w-10 items-center justify-center rounded-none border border-retro-ink/45 bg-retro-canvas/90 text-retro-ink transition-transform hover:scale-105 hover:bg-retro-ink/10 active:scale-95"
              >
                {isPaused ? <Play size={20} /> : <Pause size={20} />}
              </button>
              <button
                type="button"
                onClick={stopRecording}
                className="flex h-10 w-10 items-center justify-center rounded-none border border-rose-400/40 bg-rose-500/10 text-rose-300 transition-transform hover:scale-105 hover:bg-rose-500/20 hover:text-rose-200 active:scale-95"
              >
                <Square size={24} />
              </button>
            </div>
          </div>
        )}

        {audioURL && (
          <div className="flex flex-col items-center gap-2 w-full">
            <div className="max-w-[280px] truncate text-center font-mono text-[10px] uppercase tracking-[0.12em] text-retro-ink/70">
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
