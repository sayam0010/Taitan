import { motion } from "motion/react";
import { Send, Shield, Zap, ExternalLink, Globe, Cpu } from "lucide-react";

const TELEGRAM_LINK = "https://t.me/+c5KYyhKCt5ViYzNl";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-secondary/20 blur-[120px] rounded-full animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:40px_40px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-6 py-8 md:px-12 flex justify-between items-center max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center rotate-12">
            <Cpu className="text-black w-6 h-6 -rotate-12" />
          </div>
          <span className="font-display text-xl font-bold tracking-tighter uppercase">Taitan Haxx</span>
        </motion.div>
        
        <motion.a 
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-brand-primary transition-colors uppercase tracking-widest bg-white/5 px-4 py-2 rounded-full border border-white/10"
        >
          Join Telegram <ExternalLink size={14} />
        </motion.a>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 pt-20 pb-32 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-bold tracking-[0.3em] uppercase rounded-full border border-brand-primary/20 backdrop-blur-sm">
            v2.4 - Optimization Update
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-8 leading-[0.9]"
        >
          THE ULTIMATE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
            PANEL ACCESS
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="max-w-xl text-zinc-400 text-lg md:text-xl mb-12 font-light leading-relaxed"
        >
          Elevate your experience with our high-performance panel. Secure, fast, and 
          exclusively available through our official channel.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a 
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="glow-btn group bg-brand-primary text-black px-12 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_30px_rgba(0,255,0,0.3)]"
          >
            ORDER NOW ON TELEGRAM
            <Send className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
          </a>
        </motion.div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 w-full">
          {[
            { icon: Zap, title: "Lightning Fast", desc: "Optimized infrastructure for zero latency performance." },
            { icon: Shield, title: "Military Grade", desc: "Integrated security layers protecting your data 24/7." },
            { icon: Globe, title: "Global Network", desc: "Nodes worldwide ensuring stability across all regions." }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + (i * 0.1) }}
              className="glass-panel p-8 text-left group hover:border-brand-primary/50 transition-colors"
            >
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:bg-brand-primary/10 group-hover:border-brand-primary/20 transition-all">
                <feature.icon className="text-zinc-400 group-hover:text-brand-primary transition-colors" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-zinc-500 leading-relaxed text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 px-6 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
              <Cpu className="text-black w-4 h-4" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest">Taitan Haxx © 2026</span>
          </div>

          <div className="flex gap-8">
            <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-[0.2em] text-zinc-500 hover:text-brand-primary transition-colors">Telegram</a>
            <a href="#" className="text-xs uppercase tracking-[0.2em] text-zinc-500 hover:text-brand-primary transition-colors">Discord</a>
            <a href="#" className="text-xs uppercase tracking-[0.2em] text-zinc-500 hover:text-brand-primary transition-colors">Privacy</a>
          </div>

          <div className="text-[10px] text-zinc-700 uppercase tracking-widest font-mono">
            SECURED END-TO-END ENCRYPTION ACTIVE
          </div>
        </div>
      </footer>
    </div>
  );
}
