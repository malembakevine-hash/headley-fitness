
import React, { useEffect, useRef, useState } from 'react';
import { geminiService, audioUtils } from '../geminiService';

interface Props {
  onClose: () => void;
}

const LiveCoach: React.FC<Props> = ({ onClose }) => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef(new Set<AudioBufferSourceNode>());
  const sessionRef = useRef<any>(null);
  const frameIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    const startSession = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
        if (videoRef.current) videoRef.current.srcObject = stream;

        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
        outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

        const sessionPromise = geminiService.connectLive({
          onopen: () => {
            setIsActive(true);
            setIsConnecting(false);
            
            const source = audioContextRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = audioUtils.createBlob(inputData);
              sessionPromise.then(s => s.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextRef.current!.destination);
          },
          onmessage: async (message: any) => {
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && outputAudioContextRef.current) {
              const ctx = outputAudioContextRef.current;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const buffer = await audioUtils.decodeAudioData(audioUtils.decode(base64Audio), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.connect(ctx.destination);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
              source.onended = () => sourcesRef.current.delete(source);
            }
            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e: any) => console.error("Erreur Live", e),
          onclose: () => setIsActive(false),
        });

        sessionRef.current = await sessionPromise;

        frameIntervalRef.current = window.setInterval(() => {
          if (videoRef.current && canvasRef.current && videoRef.current.videoWidth > 0) {
            const ctx = canvasRef.current.getContext('2d');
            canvasRef.current.width = videoRef.current.videoWidth / 2;
            canvasRef.current.height = videoRef.current.videoHeight / 2;
            ctx?.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
            const data = canvasRef.current.toDataURL('image/jpeg', 0.5).split(',')[1];
            sessionPromise.then(s => s.sendRealtimeInput({ 
              media: { data, mimeType: 'image/jpeg' } 
            }));
          }
        }, 1000);
      } catch (err) {
        console.error("Échec du démarrage de la session Live", err);
        setIsConnecting(false);
      }
    };

    startSession();
    return () => {
      if (frameIntervalRef.current) clearInterval(frameIntervalRef.current);
      sessionRef.current?.close();
      audioContextRef.current?.close();
      outputAudioContextRef.current?.close();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-background-dark/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 animate-fade-in-up">
      <button onClick={onClose} className="absolute top-6 right-6 size-12 rounded-full bg-surface-highlight flex items-center justify-center text-white hover:bg-white/10 transition-colors">
        <span className="material-symbols-outlined">close</span>
      </button>

      <div className="w-full max-w-4xl flex flex-col items-center gap-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">Entraînement Live avec <span className="text-primary">Headley</span></h2>
          <p className="text-text-secondary">Correction de forme par IA et coaching en temps réel.</p>
        </div>

        <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-primary/20 bg-black shadow-2xl">
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover grayscale-[0.5]" />
          <canvas ref={canvasRef} className="hidden" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
          
          <div className="absolute bottom-6 left-6 flex items-center gap-4">
            <div className={`size-4 rounded-full ${isActive ? 'bg-primary animate-pulse' : 'bg-red-500'}`}></div>
            <span className="text-sm font-bold uppercase tracking-widest">{isActive ? 'Session Live Active' : 'Connexion...'}</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className={`size-24 rounded-full flex items-center justify-center border-4 border-primary transition-all duration-500 ${isActive ? 'scale-110 shadow-[0_0_50px_rgba(19,236,91,0.4)]' : 'opacity-50'}`}>
            <span className="material-symbols-outlined text-4xl text-primary animate-pulse">mic</span>
          </div>
          <p className="text-sm text-gray-400 font-mono">Headley est à l'écoute...</p>
        </div>

        {isConnecting && (
          <div className="absolute inset-0 bg-background-dark/80 flex flex-col items-center justify-center z-10">
            <div className="size-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-primary font-bold animate-pulse">Calibration des capteurs IA...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveCoach;
