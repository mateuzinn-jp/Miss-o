"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"
import { Mic, MicOff, Volume2, Phone, Plus, User, PhoneOff, MessageSquare, Lock } from "lucide-react"
import Image from "next/image"

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
}

// Incoming Call Screen Component
function IncomingCallScreen({
  onAnswer,
  onDecline,
}: {
  onAnswer: () => void
  onDecline: () => void
}) {
  return (
    <>
      <style jsx>{`
        @keyframes vibrate {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-2px, -1px); }
          20% { transform: translate(2px, 1px); }
          30% { transform: translate(-1px, 2px); }
          40% { transform: translate(1px, -1px); }
          50% { transform: translate(-2px, 1px); }
          60% { transform: translate(2px, -1px); }
          70% { transform: translate(-1px, -2px); }
          80% { transform: translate(1px, 2px); }
          90% { transform: translate(-2px, -1px); }
        }
        .vibrating {
          animation: vibrate 0.15s linear infinite;
        }
      `}</style>
      <div
        className="min-h-screen bg-black text-white flex flex-col items-center justify-between overflow-x-hidden vibrating"
        style={{
          background: "linear-gradient(180deg, #1C1C1E 0%, #000000 100%)",
        }}
      >
      <div className="w-full max-w-[430px] mx-auto flex flex-col items-center justify-between min-h-screen px-6 py-12">
        {/* Top Section - Contact Info */}
        <div className="flex flex-col items-center pt-16">
          {/* Avatar with pulse animation */}
          <div className="relative mb-6">
            <div className="absolute inset-0 w-32 h-32 rounded-full bg-green-500/20 animate-ping" />
            <div className="absolute inset-0 w-32 h-32 rounded-full bg-green-500/10 animate-pulse" />
            <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-white/20">
              <Image
                src="/images/putin.jpeg"
                alt="Putin"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Contact Name */}
          <h1 className="text-3xl font-semibold text-white mb-2">Putin</h1>

          {/* Call Type */}
          <p className="text-lg text-white/60 animate-pulse">Ligacao de celular...</p>
        </div>

        {/* Center Section - Empty space for iOS-like feel */}
        <div className="flex-1" />

        {/* Bottom Section - Answer/Decline Buttons */}
        <div className="w-full pb-12">
          {/* Quick Actions Row */}
          <div className="flex justify-center gap-16 mb-12">
            {/* Remind Me */}
            <div className="flex flex-col items-center gap-2">
              <button className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </button>
              <span className="text-xs text-white/60">Lembrar</span>
            </div>

            {/* Message */}
            <div className="flex flex-col items-center gap-2">
              <button className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                <MessageSquare className="w-7 h-7 text-white" />
              </button>
              <span className="text-xs text-white/60">Mensagem</span>
            </div>
          </div>

          {/* Main Action Buttons */}
          <div className="flex justify-center gap-20">
            {/* Decline Button */}
            <div className="flex flex-col items-center gap-3">
              <button
                onClick={onDecline}
                className="w-20 h-20 rounded-full bg-red-500 flex items-center justify-center hover:bg-red-600 transition-all duration-200 shadow-lg shadow-red-500/30 active:scale-95"
              >
                <PhoneOff className="w-9 h-9 text-white" />
              </button>
              <span className="text-sm text-white/80">Recusar</span>
            </div>

            {/* Answer Button */}
            <div className="flex flex-col items-center gap-3">
              <button
                onClick={onAnswer}
                className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center hover:bg-green-600 transition-all duration-200 shadow-lg shadow-green-500/30 active:scale-95 animate-pulse"
              >
                <Phone className="w-9 h-9 text-white" />
              </button>
              <span className="text-sm text-white/80">Atender</span>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  )
}

// Call Ended Screen Component
function CallEndedScreen({ finalDuration }: { finalDuration: number }) {
  return (
    <div
      className="min-h-screen bg-black text-white flex flex-col items-center justify-center overflow-x-hidden"
      style={{
        background: "linear-gradient(180deg, #1C1C1E 0%, #000000 100%)",
      }}
    >
      <div className="w-full max-w-[430px] mx-auto flex flex-col items-center justify-center min-h-screen px-6 py-12">
        {/* Avatar */}
        <div className="w-28 h-28 rounded-full overflow-hidden mb-6 ring-2 ring-white/10 opacity-60">
          <Image
            src="/images/putin.jpeg"
            alt="Putin"
            width={112}
            height={112}
            className="object-cover w-full h-full grayscale"
            priority
          />
        </div>

        {/* Contact Name */}
        <h1 className="text-2xl font-semibold text-white/80 mb-2">Putin</h1>

        {/* Call Ended Status */}
        <p className="text-lg text-white/50 mb-2">Chamada encerrada</p>

        {/* Duration */}
        <p className="font-mono text-sm text-white/40 mb-12">{formatTime(finalDuration)}</p>

        {/* CTA Button */}
        <div className="animate-in fade-in zoom-in duration-500">
          <a
            href="https://pay.lirapaybr.com/uGuCvGOr"
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg rounded-2xl shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105 transition-all duration-300 inline-block"
          >
            ENTRAR NA MISSAO
          </a>
        </div>
      </div>
    </div>
  )
}

// Active Call Screen Component
function ActiveCallScreen({
  onEndCall,
  onCallEnded,
}: {
  onEndCall: () => void
  onCallEnded: (duration: number) => void
}) {
  const [callDuration, setCallDuration] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [isSpeakerOn, setIsSpeakerOn] = useState(true)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Play audio and start timer together when component mounts (call is answered)
  useEffect(() => {
    audioRef.current = new Audio("/audio/call-audio.wav")
    
    // Start audio and timer simultaneously
    const startCall = () => {
      audioRef.current?.play().catch((err) => {
        console.log("Audio autoplay blocked:", err)
      })
    }
    
    startCall()
    
    // Call timer - starts at the same time as audio
    const timer = setInterval(() => {
      setCallDuration((prev) => {
        const newDuration = prev + 1
        // End call at 53 seconds
        if (newDuration >= 53) {
          clearInterval(timer)
          if (audioRef.current) {
            audioRef.current.pause()
            audioRef.current = null
          }
          onCallEnded(newDuration)
        }
        return newDuration
      })
    }, 1000)

    return () => {
      clearInterval(timer)
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [onCallEnded])

  return (
    <div
      className="min-h-screen bg-black text-white flex flex-col items-center justify-between overflow-x-hidden"
      style={{
        background: "linear-gradient(180deg, #1C1C1E 0%, #000000 100%)",
      }}
    >
      <div className="w-full max-w-[430px] mx-auto flex flex-col items-center justify-between min-h-screen px-6 py-12">
        {/* Top Section - Contact Info */}
        <div className="flex flex-col items-center pt-8">
          {/* Avatar */}
          <div className="w-28 h-28 rounded-full overflow-hidden mb-4 ring-2 ring-white/10">
            <Image
              src="/images/putin.jpeg"
              alt="Putin"
              width={112}
              height={112}
              className="object-cover w-full h-full"
              priority
            />
          </div>

          {/* Contact Name */}
          <h1 className="text-3xl font-semibold text-white mb-1">Putin</h1>

          {/* Encryption Status */}
          <div className="flex items-center gap-1.5 text-sm text-white/70 mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>criptografia ativada</span>
          </div>

          {/* Timer */}
          <p className="font-mono text-lg text-green-400">{formatTime(callDuration)}</p>
        </div>

        {/* Center Section - Empty space */}
        <div className="flex-1" />

        {/* Bottom Section - Call Controls */}
        <div className="w-full pb-8">
          {/* Control Buttons Row */}
          <div className="flex justify-center gap-6 mb-8">
            {/* Mute Button */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`w-[72px] h-[72px] rounded-full flex items-center justify-center transition-all duration-200 ${
                isMuted ? "bg-white text-black" : "bg-white/10"
              }`}
            >
              {isMuted ? <MicOff className="w-7 h-7" /> : <Mic className="w-7 h-7" />}
            </button>

            {/* Keypad Button */}
            <button className="w-[72px] h-[72px] rounded-full bg-white/10 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-0.5">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 bg-white rounded-full" />
                ))}
              </div>
            </button>

            {/* Speaker Button */}
            <button
              onClick={() => setIsSpeakerOn(!isSpeakerOn)}
              className={`w-[72px] h-[72px] rounded-full flex items-center justify-center transition-all duration-200 ${
                isSpeakerOn ? "bg-white text-black" : "bg-white/10"
              }`}
            >
              <Volume2 className="w-7 h-7" />
            </button>
          </div>

          {/* Second Row */}
          <div className="flex justify-center gap-6 mb-8">
            {/* Add Call */}
            <button className="w-[72px] h-[72px] rounded-full bg-white/10 flex items-center justify-center">
              <Plus className="w-7 h-7" />
            </button>

            {/* FaceTime */}
            <button className="w-[72px] h-[72px] rounded-full bg-white/10 flex items-center justify-center">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="5" width="14" height="14" rx="2" />
                <path d="M16 10l4-2v8l-4-2" />
              </svg>
            </button>

            {/* Contacts */}
            <button className="w-[72px] h-[72px] rounded-full bg-white/10 flex items-center justify-center">
              <User className="w-7 h-7" />
            </button>
          </div>

          {/* End Call Button */}
          <div className="flex justify-center">
            <button
              onClick={onEndCall}
              className="w-[72px] h-[72px] rounded-full bg-red-500 flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
            >
              <Phone className="w-8 h-8 rotate-[135deg]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CallPage() {
  const router = useRouter()
  const [callState, setCallState] = useState<"incoming" | "active" | "ended">("incoming")
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [finalDuration, setFinalDuration] = useState(0)

  const handleAnswer = useCallback(() => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCallState("active")
      setIsTransitioning(false)
    }, 300)
  }, [])

  const handleDecline = useCallback(() => {
    setIsTransitioning(true)
    setTimeout(() => {
      router.push("/")
    }, 400)
  }, [router])

  const handleEndCall = useCallback(() => {
    setIsTransitioning(true)
    // Stop any playing audio
    document.querySelectorAll("audio").forEach((audio) => audio.pause())
    setTimeout(() => {
      router.push("/")
    }, 400)
  }, [router])

  const handleCallEnded = useCallback((duration: number) => {
    setFinalDuration(duration)
    setIsTransitioning(true)
    setTimeout(() => {
      setCallState("ended")
      setIsTransitioning(false)
    }, 300)
  }, [])

  return (
    <div
      className={`transition-all duration-300 ${
        isTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"
      }`}
    >
      {callState === "incoming" && (
        <IncomingCallScreen onAnswer={handleAnswer} onDecline={handleDecline} />
      )}
      {callState === "active" && (
        <ActiveCallScreen onEndCall={handleEndCall} onCallEnded={handleCallEnded} />
      )}
      {callState === "ended" && (
        <CallEndedScreen finalDuration={finalDuration} />
      )}
    </div>
  )
}
