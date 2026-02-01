"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Gamepad2, Shield, Clock, CheckCircle2, Gift, Zap, Star, Users, ChevronDown, Play, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUTMParams } from "@/hooks/use-utm-params"

export default function Home() {
  const { redirectWithUTMs } = useUTMParams()
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 })
  const [selectedGame, setSelectedGame] = useState<"fc26" | "fc25" | null>(null)
  const [showVideo, setShowVideo] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const videoRef = useRef<HTMLIFrameElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 }
        }
        return { minutes: 14, seconds: 59 }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Haptic feedback for mobile
  const triggerHaptic = () => {
    if (navigator.vibrate) {
      navigator.vibrate(10)
    }
  }

  const scrollToCTA = () => {
    triggerHaptic()
    ctaRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
  }

  const handleBuyEAFC26 = () => {
    triggerHaptic()
    redirectWithUTMs("https://go.invictuspay.app.br/xjtgl")
  }

  const handleBuyEAFC25 = () => {
    triggerHaptic()
    redirectWithUTMs("https://go.invictuspay.app.br/sak9r")
  }

  const handleSelectGame = (game: "fc26" | "fc25") => {
    triggerHaptic()
    setSelectedGame(game)
  }

  return (
    <main className="min-h-screen bg-[#030308] overflow-x-hidden">
      {/* Fixed Header with Timer */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/95 to-transparent backdrop-blur-sm safe-area-inset-top">
        <div className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 py-2 px-4">
          <div className="flex items-center justify-center gap-2">
            <Clock className="w-4 h-4 text-white animate-pulse" />
            <span className="text-white font-bold text-sm tracking-wide">
              OFERTA EXPIRA EM {String(timeLeft.minutes).padStart(2, "0")}:{String(timeLeft.seconds).padStart(2, "0")}
            </span>
          </div>
        </div>
      </header>

      {/* Hero Section - Full Screen */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-16 pb-8 px-4">
        {/* Animated Background */}
        <div 
          className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#030308] to-[#030308]"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMzYjgyZjYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        
        {/* Floating particles */}
        <div className="absolute top-20 left-10 w-2 h-2 bg-blue-500/30 rounded-full animate-float" />
        <div className="absolute top-40 right-8 w-3 h-3 bg-emerald-500/30 rounded-full animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-40 left-6 w-2 h-2 bg-blue-500/20 rounded-full animate-float" style={{ animationDelay: "2s" }} />

        {/* Content */}
        <div className="relative z-10 w-full max-w-md mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 mb-6 animate-in fade-in slide-in-from-top-4 duration-700">
            <Gift className="w-4 h-4 text-amber-400" />
            <span className="text-white/90 text-sm font-medium">Oferta Exclusiva por Tempo Limitado</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">WG</span> PATCH
          </h1>

          <p className="text-lg text-white/70 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            Seu EA FC completo com times brasileiros 100% atualizados
          </p>

          {/* Video Preview */}
          <div 
            className="relative w-full aspect-video bg-black/50 rounded-2xl overflow-hidden mb-8 border border-white/10 shadow-2xl shadow-blue-500/10 animate-in fade-in zoom-in-95 duration-700 delay-500 cursor-pointer group"
            onClick={() => setShowVideo(true)}
          >
            {!showVideo ? (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-emerald-600/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>
                <p className="absolute bottom-4 left-0 right-0 text-white/60 text-sm">Toque para assistir</p>
              </>
            ) : (
              <>
                <iframe
                  ref={videoRef}
                  className="absolute inset-0 w-full h-full border-0"
                  src={`https://www.youtube.com/embed/S0YS75jvgXE?autoplay=1&mute=${isMuted ? 1 : 0}&loop=1&playlist=S0YS75jvgXE&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1`}
                  title="Video demonstracao WG Patch"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                <button
                  onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted); triggerHaptic(); }}
                  className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center border border-white/20 z-10"
                >
                  {isMuted ? <VolumeX className="w-5 h-5 text-white" /> : <Volume2 className="w-5 h-5 text-white" />}
                </button>
              </>
            )}
          </div>

          {/* Scroll indicator */}
          <button 
            onClick={scrollToCTA}
            className="animate-bounce mt-4"
          >
            <ChevronDown className="w-8 h-8 text-white/40" />
          </button>
        </div>
      </section>

      {/* Game Selection Section */}
      <section ref={ctaRef} className="relative py-12 px-4">
        <div className="max-w-md mx-auto">
          {/* Section Title */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Escolha sua versao</h2>
            <p className="text-white/50 text-sm">Selecione o jogo que deseja atualizar</p>
          </div>

          {/* Game Cards */}
          <div className="space-y-4">
            {/* EA FC 26 Card */}
            <button
              onClick={() => handleSelectGame("fc26")}
              className={`relative w-full overflow-hidden rounded-3xl transition-all duration-500 transform active:scale-[0.98] ${
                selectedGame === "fc26" 
                  ? "ring-2 ring-blue-500 ring-offset-2 ring-offset-[#030308] scale-[1.02]" 
                  : "hover:scale-[1.01]"
              }`}
            >
              {/* Card Background with Image */}
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="https://iili.io/fQlHxfa.png"
                  alt="EA FC 26"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                
                {/* Discount Badge */}
                <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  -60% OFF
                </div>

                {/* Selection Indicator */}
                {selectedGame === "fc26" && (
                  <div className="absolute top-3 left-3 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-in zoom-in duration-300">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                )}

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-white font-bold text-2xl mb-1">EA FC 26</h3>
                      <p className="text-white/60 text-sm">PS4 / PS5 / Xbox</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/50 text-sm line-through">R$ 109,90</p>
                      <p className="text-blue-400 font-black text-3xl animate-pulse drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">R$ 19,90</p>
                    </div>
                  </div>
                </div>
              </div>
            </button>

            {/* EA FC 25 Card */}
            <button
              onClick={() => handleSelectGame("fc25")}
              className={`relative w-full overflow-hidden rounded-3xl transition-all duration-500 transform active:scale-[0.98] ${
                selectedGame === "fc25" 
                  ? "ring-2 ring-emerald-500 ring-offset-2 ring-offset-[#030308] scale-[1.02]" 
                  : "hover:scale-[1.01]"
              }`}
            >
              {/* Card Background with Image */}
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="https://iili.io/fQlHnig.png"
                  alt="EA FC 25"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                
                {/* Discount Badge */}
                <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  -75% OFF
                </div>

                {/* Selection Indicator */}
                {selectedGame === "fc25" && (
                  <div className="absolute top-3 left-3 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg animate-in zoom-in duration-300">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                )}

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-white font-bold text-2xl mb-1">EA FC 25</h3>
                      <p className="text-white/60 text-sm">PS4 / PS5 / Xbox</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/50 text-sm line-through">R$ 89,90</p>
                      <p className="text-emerald-400 font-black text-3xl animate-pulse drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]">R$ 9,90</p>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* CTA Button */}
          <div className="mt-8">
            <Button
              onClick={selectedGame === "fc26" ? handleBuyEAFC26 : selectedGame === "fc25" ? handleBuyEAFC25 : scrollToCTA}
              disabled={!selectedGame}
              className={`w-full h-16 rounded-2xl font-bold text-lg shadow-xl transition-all duration-300 active:scale-[0.98] ${
                selectedGame === "fc26"
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 shadow-blue-500/30"
                  : selectedGame === "fc25"
                  ? "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 shadow-emerald-500/30"
                  : "bg-white/10 text-white/50 cursor-not-allowed"
              } text-white`}
            >
              {selectedGame 
                ? `GARANTIR ${selectedGame === "fc26" ? "EA FC 26 POR R$ 19,90" : "EA FC 25 POR R$ 9,90"}` 
                : "SELECIONE UMA VERSAO ACIMA"
              }
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 px-4">
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-bold text-white text-center mb-8">O que voce recebe</h2>
          
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Gamepad2, title: "Instalacao Remota", subtitle: "100% GRATIS", color: "text-green-400", bg: "bg-green-500/10" },
              { icon: Zap, title: "Atualizacoes", subtitle: "VITALICIAS", color: "text-amber-400", bg: "bg-amber-500/10" },
              { icon: Shield, title: "Garantia", subtitle: "7 DIAS", color: "text-blue-400", bg: "bg-blue-500/10" },
              { icon: Users, title: "+10.000", subtitle: "CLIENTES", color: "text-purple-400", bg: "bg-purple-500/10" },
            ].map((item, index) => (
              <div 
                key={index}
                className={`${item.bg} rounded-2xl p-4 border border-white/5 flex flex-col items-center text-center`}
              >
                <item.icon className={`w-8 h-8 ${item.color} mb-2`} />
                <p className="text-white font-semibold text-sm">{item.title}</p>
                <p className={`${item.color} text-xs font-bold`}>{item.subtitle}</p>
              </div>
            ))}
          </div>

          {/* Features List */}
          <div className="mt-8 bg-white/5 rounded-2xl p-5 border border-white/5">
            <h3 className="text-white font-semibold mb-4">Incluso no pacote:</h3>
            <div className="space-y-3">
              {[
                "Todos os times brasileiros Serie A e B",
                "Elencos 100% atualizados 2025",
                "Uniformes e escudos oficiais",
                "Estadios brasileiros",
                "Narracao em portugues",
                "Suporte via WhatsApp 24h",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-white/80 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-8 px-4">
        <div className="max-w-md mx-auto">
          <div className="bg-gradient-to-r from-white/5 to-white/[0.02] rounded-2xl p-5 border border-white/10">
            <div className="flex items-center justify-around">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <span className="text-white font-bold text-xl">4.9</span>
                </div>
                <p className="text-white/50 text-xs">Avaliacao</p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="text-center">
                <p className="text-white font-bold text-xl">+10k</p>
                <p className="text-white/50 text-xs">Vendas</p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="text-center">
                <p className="text-white font-bold text-xl">100%</p>
                <p className="text-white/50 text-xs">Seguro</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-8 px-4 pb-32">
        <div className="max-w-md mx-auto">
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 rounded-2xl p-6 border border-green-500/20">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <Shield className="w-7 h-7 text-green-400" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1">Garantia de 7 dias</h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  Se por qualquer motivo voce nao ficar satisfeito, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-[#030308] via-[#030308]/95 to-transparent pt-6 pb-safe safe-area-inset-bottom">
        <div className="max-w-md mx-auto px-4 pb-4">
          <Button
            onClick={selectedGame === "fc26" ? handleBuyEAFC26 : selectedGame === "fc25" ? handleBuyEAFC25 : scrollToCTA}
            className={`w-full h-14 rounded-xl font-bold text-base shadow-xl transition-all duration-300 active:scale-[0.98] ${
              selectedGame === "fc26"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 shadow-blue-500/30"
                : selectedGame === "fc25"
                ? "bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-emerald-500/30"
                : "bg-gradient-to-r from-blue-500 to-emerald-500 shadow-blue-500/20"
            } text-white`}
          >
            {selectedGame 
              ? `COMPRAR AGORA - ${selectedGame === "fc26" ? "R$ 19,90" : "R$ 9,90"}` 
              : "ESCOLHER MINHA VERSAO"
            }
          </Button>
          <p className="text-center text-white/30 text-xs mt-2">Pagamento 100% seguro via PIX ou cartao</p>
        </div>
      </div>
    </main>
  )
}
