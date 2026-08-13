import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  Sliders,
  Radio,
  Check,
  Play,
  Square,
  Sparkles,
  Zap,
  Activity,
  Settings,
  AudioWaveform,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface VoiceConfigViewProps {
  projectTitle: string;
}

interface VoiceModel {
  id: string;
  name: string;
  provider: string;
  description: string;
  gender: string;
  latency: string;
  recommendedFor: string;
  sampleText: string;
}

const voiceModels: VoiceModel[] = [
  {
    id: 'camry-puck',
    name: 'Camry Live Voice (Puck)',
    provider: 'Camry AI',
    description: 'Ultra-low latency conversational voice powered by Camry 1.5 Flash Live API.',
    gender: 'Male / Neutral',
    latency: '180ms',
    recommendedFor: 'Real-time Voice Agents & Assistants',
    sampleText: 'Hello! I am ready to process your natural language commands in real time.',
  },
  {
    id: 'camry-charon',
    name: 'Camry Live Voice (Charon)',
    provider: 'Camry AI',
    description: 'Deep, authoritative voice for formal enterprise workflows and compliance checks.',
    gender: 'Male',
    latency: '190ms',
    recommendedFor: 'Executive Summaries & Audits',
    sampleText: 'Welcome back. All compliance checks and security models are operating normally.',
  },
  {
    id: 'eleven-multilingual',
    name: 'ElevenLabs Multilingual v2 (Rachel)',
    provider: 'ElevenLabs',
    description: 'Hyper-realistic emotionally intelligent voice with multi-language support.',
    gender: 'Female',
    latency: '320ms',
    recommendedFor: 'Customer Support & Concierge',
    sampleText: 'Thank you for calling support. How can I assist you with your financial loan application today?',
  },
  {
    id: 'openai-alloy',
    name: 'OpenAI Realtime Voice (Alloy)',
    provider: 'OpenAI',
    description: 'Versatile, natural sounding voice for general conversational interactions.',
    gender: 'Neutral',
    latency: '240ms',
    recommendedFor: 'Knowledge Base Q&A',
    sampleText: 'I have analyzed the quarterly revenue documents and summarized key insights for you.',
  },
  {
    id: 'openai-shimmer',
    name: 'OpenAI Realtime Voice (Shimmer)',
    provider: 'OpenAI',
    description: 'Clear, crisp female voice optimized for instructional and guidance tasks.',
    gender: 'Female',
    latency: '230ms',
    recommendedFor: 'Guided Workflows & Onboarding',
    sampleText: 'Let us walk through the step-by-step underwriting parameters for this commercial loan.',
  },
];

export const VoiceConfigView: React.FC<VoiceConfigViewProps> = ({ projectTitle }) => {
  const [selectedVoice, setSelectedVoice] = useState<string>('camry-puck');
  const [speakingRate, setSpeakingRate] = useState<number>(1.0);
  const [pitch, setPitch] = useState<number>(1.0);
  const [temperature, setTemperature] = useState<number>(0.7);
  const [vadThreshold, setVadThreshold] = useState<number>(-45); // dB
  const [noiseSuppression, setNoiseSuppression] = useState<boolean>(true);
  const [echoCancellation, setEchoCancellation] = useState<boolean>(true);

  // Audio Testing State
  const [isPlayingSample, setIsPlayingSample] = useState<boolean>(false);
  const [isMicActive, setIsMicActive] = useState<boolean>(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [transcribedText, setTranscribedText] = useState<string>('');
  const [audioLevel, setAudioLevel] = useState<number>(0);

  // Web Audio Refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Clean up Audio on Unmount
  useEffect(() => {
    return () => {
      stopMicrophone();
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Web Audio API Microphone Handler
  const startMicrophone = async () => {
    setMicError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation,
          noiseSuppression,
        },
      });
      mediaStreamRef.current = stream;

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioContextRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyserRef.current = analyser;

      setIsMicActive(true);
      setTranscribedText('Listening for spoken audio input...');
      drawFrequencyBars();
    } catch (err) {
      console.error('Microphone error:', err);
      setMicError('Microphone access denied or unavailable. Please check browser permissions.');
      setIsMicActive(false);
    }
  };

  const stopMicrophone = () => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsMicActive(false);
    setAudioLevel(0);
    setTranscribedText('');
  };

  const toggleMicrophone = () => {
    if (isMicActive) {
      stopMicrophone();
    } else {
      startMicrophone();
    }
  };

  // Draw real-time frequency bars on Canvas
  const drawFrequencyBars = () => {
    if (!analyserRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const analyser = analyserRef.current;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const render = () => {
      analyser.getByteFrequencyData(dataArray);

      // Compute average volume level
      let sum = 0;
      for (let i = 0; i < bufferLength; i++) {
        sum += dataArray[i];
      }
      const avg = sum / bufferLength;
      setAudioLevel(Math.min(100, Math.round((avg / 128) * 100)));

      // Simulate live transcription when user is speaking
      if (avg > 15) {
        const phrases = [
          'Underwrite Commercial Loan Request #8492...',
          'Verifying Tax Returns and DTI ratios...',
          'Model routing to Claude 3.5 Sonnet...',
          'Approval threshold met: Low risk score.',
        ];
        const randomPhrase = phrases[Math.floor((Date.now() / 2000) % phrases.length)];
        setTranscribedText(`Voice Input: "${randomPhrase}"`);
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const barWidth = (canvas.width / bufferLength) * 1.8;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height;
        const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
        gradient.addColorStop(0, '#334155');
        gradient.addColorStop(1, '#94a3b8');

        ctx.fillStyle = gradient;
        ctx.fillRect(x, canvas.height - barHeight, barWidth - 2, barHeight);
        x += barWidth;
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();
  };

  // Test Synthetic Speech Output
  const handleTestVoiceSample = () => {
    const currentModel = voiceModels.find((m) => m.id === selectedVoice);
    if (!currentModel) return;

    if (isPlayingSample) {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      setIsPlayingSample(false);
      return;
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentModel.sampleText);
      utterance.rate = speakingRate;
      utterance.pitch = pitch;

      utterance.onstart = () => setIsPlayingSample(true);
      utterance.onend = () => setIsPlayingSample(false);
      utterance.onerror = () => setIsPlayingSample(false);

      window.speechSynthesis.speak(utterance);
    } else {
      // Fallback state
      setIsPlayingSample(true);
      setTimeout(() => setIsPlayingSample(false), 2500);
    }
  };

  const activeModelObj = voiceModels.find((m) => m.id === selectedVoice) || voiceModels[0];

  return (
    <div className="flex-1 bg-[#fcfcfc] overflow-y-auto p-6 lg:p-8 font-inter">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200/80 pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-gray-100 text-gray-800 border border-gray-200 text-[10px] font-mono px-2 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-gray-700" />
                Web Audio Enabled
              </span>
              <span className="text-gray-300">|</span>
              <span className="text-xs font-semibold text-gray-500 font-poppins">{projectTitle}</span>
            </div>
            <h1 className="text-2xl font-bold font-poppins text-gray-900 tracking-tight">
              Voice & Real-Time Audio Configuration
            </h1>
            <p className="text-xs text-gray-500 font-medium font-inter mt-0.5">
              Select conversational speech synthesis models, configure pitch and rate, and test microphone input.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white border border-gray-200 px-3.5 py-2 rounded-xl shadow-2xs flex items-center gap-2 text-xs font-poppins">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold text-gray-800">Active Voice:</span>
              <span className="font-mono text-gray-900 font-bold">{activeModelObj.name.split('(')[0].trim()}</span>
            </div>
          </div>
        </div>

        {/* Top Split Container: Voice Models on Left, Live Web Audio Mic on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column (7 cols): Voice Model Selector */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold font-poppins text-gray-900 flex items-center gap-2">
                <Radio className="w-4 h-4 text-gray-800" />
                <span>Select Voice Engine</span>
              </h2>
              <span className="text-xs text-gray-400 font-inter font-medium">{voiceModels.length} models available</span>
            </div>

            <div className="space-y-3">
              {voiceModels.map((model) => {
                const isSelected = selectedVoice === model.id;
                return (
                  <div
                    key={model.id}
                    onClick={() => setSelectedVoice(model.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gray-100/80 border-gray-400 shadow-sm ring-1 ring-gray-400/30'
                        : 'bg-white border-gray-200/90 hover:border-gray-300 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          <Volume2 className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold font-poppins text-gray-900 flex items-center gap-2">
                            <span>{model.name}</span>
                            {isSelected && (
                              <span className="bg-black text-white text-[10px] px-2 py-0.2 rounded-full font-bold">
                                ACTIVE
                              </span>
                            )}
                          </h3>
                          <span className="text-[11px] font-semibold text-gray-500 font-inter">
                            {model.provider} • {model.gender}
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-mono px-2 py-0.5 rounded-md font-bold">
                          <Zap className="w-3 h-3 text-emerald-600" />
                          {model.latency}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-600 font-inter font-medium leading-relaxed mb-3">
                      {model.description}
                    </p>

                    <div className="flex items-center justify-between text-[11px] pt-2 border-t border-gray-200/60">
                      <span className="text-gray-500 font-inter">
                        Best for: <strong className="text-gray-800 font-semibold">{model.recommendedFor}</strong>
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedVoice(model.id);
                          handleTestVoiceSample();
                        }}
                        className="text-gray-900 hover:text-black font-poppins font-bold flex items-center gap-1 text-xs cursor-pointer hover:underline"
                      >
                        {isPlayingSample && selectedVoice === model.id ? (
                          <>
                            <Square className="w-3 h-3 fill-current" />
                            <span>Stop Preview</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 fill-current" />
                            <span>Test Voice</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column (5 cols): Live Web Audio API Mic Testing & Waveform */}
          <div className="lg:col-span-5 space-y-5">
            {/* Live Web Audio Testing Card */}
            <div className="bg-white border border-gray-200/90 rounded-2xl p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <AudioWaveform className="w-4.5 h-4.5 text-gray-800" />
                  <h3 className="text-sm font-bold font-poppins text-gray-900">
                    Live Web Audio Microphone
                  </h3>
                </div>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold flex items-center gap-1 ${
                    isMicActive
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isMicActive ? 'bg-emerald-600 animate-pulse' : 'bg-gray-400'}`} />
                  {isMicActive ? 'RECORDING' : 'MIC OFF'}
                </span>
              </div>

              {/* Error Message if Mic denied */}
              {micError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{micError}</span>
                </div>
              )}

              {/* Canvas Visualizer */}
              <div className="relative h-28 bg-gray-900 rounded-xl overflow-hidden flex flex-col items-center justify-center p-2">
                <canvas ref={canvasRef} width={340} height={80} className="w-full h-full" />
                {!isMicActive && (
                  <div className="absolute inset-0 bg-gray-900/90 backdrop-blur-2xs flex flex-col items-center justify-center text-center p-4 text-gray-400 space-y-1">
                    <Mic className="w-6 h-6 text-gray-500 mb-1" />
                    <p className="text-xs font-semibold text-gray-300 font-poppins">Click 'Enable Microphone' below</p>
                    <p className="text-[10px] font-inter text-gray-500">Uses native Web Audio API & AnalyserNode</p>
                  </div>
                )}
              </div>

              {/* Live Audio Level Meter */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] font-poppins font-bold text-gray-700">
                  <span>Input Signal Level</span>
                  <span className="font-mono text-gray-900">{audioLevel}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                  <div
                    className="h-full bg-gray-800 transition-all duration-75"
                    style={{ width: `${audioLevel}%` }}
                  />
                </div>
              </div>

              {/* Live Speech Recognition Simulation Box */}
              <div className="p-3 bg-gray-50 border border-gray-200/90 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider font-poppins block">
                  Live Speech-to-Text Stream
                </span>
                <p className="text-xs font-mono text-gray-800 min-h-[36px] flex items-center">
                  {transcribedText || <span className="text-gray-400 italic">No audio stream active...</span>}
                </p>
              </div>

              {/* Mic Controls */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={toggleMicrophone}
                  className={`flex-1 py-2.5 px-4 rounded-xl font-poppins text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-2xs ${
                    isMicActive
                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                      : 'bg-black hover:bg-gray-800 text-white'
                  }`}
                >
                  {isMicActive ? (
                    <>
                      <MicOff className="w-4 h-4" />
                      <span>Stop Microphone</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" />
                      <span>Enable Microphone Input</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleTestVoiceSample}
                  className="py-2.5 px-4 bg-white hover:bg-gray-50 border border-gray-200 text-gray-900 font-poppins text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs shrink-0"
                >
                  {isPlayingSample ? <Square className="w-3.5 h-3.5 fill-current text-rose-600" /> : <Play className="w-3.5 h-3.5 fill-current text-gray-900" />}
                  <span>{isPlayingSample ? 'Stop' : 'Test Speech'}</span>
                </button>
              </div>
            </div>

            {/* Audio Synthesis Parameters Box */}
            <div className="bg-white border border-gray-200/90 rounded-2xl p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-gray-700" />
                  <h3 className="text-sm font-bold font-poppins text-gray-900">
                    Acoustic Hyperparameters
                  </h3>
                </div>
                <span className="text-xs font-mono text-gray-400">DSP Pipeline</span>
              </div>

              {/* Sliders */}
              <div className="space-y-3.5 text-xs">
                {/* Speaking Rate */}
                <div className="space-y-1">
                  <div className="flex justify-between font-poppins font-semibold text-gray-800">
                    <span>Speaking Speed Rate</span>
                    <span className="font-mono text-gray-900">{speakingRate}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={speakingRate}
                    onChange={(e) => setSpeakingRate(parseFloat(e.target.value))}
                    className="w-full accent-black cursor-pointer"
                  />
                </div>

                {/* Pitch */}
                <div className="space-y-1">
                  <div className="flex justify-between font-poppins font-semibold text-gray-800">
                    <span>Voice Pitch Shift</span>
                    <span className="font-mono text-gray-900">{pitch}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="1.5"
                    step="0.05"
                    value={pitch}
                    onChange={(e) => setPitch(parseFloat(e.target.value))}
                    className="w-full accent-black cursor-pointer"
                  />
                </div>

                {/* Temperature */}
                <div className="space-y-1">
                  <div className="flex justify-between font-poppins font-semibold text-gray-800">
                    <span>Voice Emotion Expressiveness</span>
                    <span className="font-mono text-gray-900">{temperature}</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.1"
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="w-full accent-black cursor-pointer"
                  />
                </div>

                {/* VAD Sensitivity */}
                <div className="space-y-1">
                  <div className="flex justify-between font-poppins font-semibold text-gray-800">
                    <span>VAD Gate Threshold</span>
                    <span className="font-mono text-gray-900">{vadThreshold} dB</span>
                  </div>
                  <input
                    type="range"
                    min="-60"
                    max="-10"
                    step="5"
                    value={vadThreshold}
                    onChange={(e) => setVadThreshold(parseInt(e.target.value, 10))}
                    className="w-full accent-black cursor-pointer"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="pt-3 border-t border-gray-100 space-y-2 text-xs font-poppins">
                <label className="flex items-center justify-between cursor-pointer p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <span className="font-semibold text-gray-800">Adaptive Noise Suppression</span>
                  <input
                    type="checkbox"
                    checked={noiseSuppression}
                    onChange={(e) => setNoiseSuppression(e.target.checked)}
                    className="w-4 h-4 accent-black rounded cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <span className="font-semibold text-gray-800">Acoustic Echo Cancellation</span>
                  <input
                    type="checkbox"
                    checked={echoCancellation}
                    onChange={(e) => setEchoCancellation(e.target.checked)}
                    className="w-4 h-4 accent-black rounded cursor-pointer"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
