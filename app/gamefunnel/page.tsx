"use client"

import { useEffect, useState } from "react"
import { Gamepad2, BookOpen, Rocket, Zap } from "lucide-react"

export default function GameFunnelPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center overflow-x-hidden px-6">
      <div
        className={`max-w-[430px] mx-auto flex flex-col items-center text-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Icon */}
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mb-8 shadow-lg shadow-green-500/30">
          <Gamepad2 className="w-12 h-12 text-white" />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
          GameFunnel
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-white/70 mb-8 leading-relaxed">
          Bem-vindo ao manual completo para criar GameFunnels que transformam leads em jogadores engajados.
        </p>

        {/* Features */}
        <div className="w-full space-y-4 mb-10">
          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-green-400" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold">Manual Completo</h3>
              <p className="text-sm text-white/60">Passo a passo detalhado</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <Rocket className="w-6 h-6 text-emerald-400" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold">Primeiros 10k/mês</h3>
              <p className="text-sm text-white/60">Estratégias comprovadas</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center">
              <Zap className="w-6 h-6 text-teal-400" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold">Templates Prontos</h3>
              <p className="text-sm text-white/60">Comece em minutos</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <button className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg rounded-2xl shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:scale-[1.02] transition-all duration-300">
          Começar Agora
        </button>

        <p className="mt-6 text-sm text-white/40">
          Acesso imediato ao conteúdo completo
        </p>
      </div>
    </div>
  )
}
