import { Bot, Zap, Users, ArrowRight, MessageSquare, TrendingUp, CheckCircle } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-black/10 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3 group">
            <Bot className="w-6 h-6 text-black transition-transform duration-300 group-hover:scale-110" />
            <span className="text-lg font-semibold text-black tracking-tight">TRW.ai</span>
          </div>
          <button className="bg-black text-white px-6 py-2 rounded-sm hover:bg-gray-900 transition-all duration-300 text-xs font-semibold tracking-wider active:scale-95 border border-black">
            GET STARTED
          </button>
        </div>
      </nav>

      <main>
        <section className="min-h-screen pt-40 pb-20 px-6 flex items-center bg-white">
          <div className="max-w-7xl mx-auto w-full">
            <div className="max-w-4xl mx-auto text-center">
              <div className="fade-in-up inline-flex items-center gap-2 px-0 py-2 mb-8 border-b border-black/30">
                <Zap className="w-4 h-4 text-black" />
                <span className="text-xs text-black font-semibold tracking-widest">AI-POWERED AUTOMATION</span>
              </div>
              <h1 className="fade-in-up delay-1 text-8xl font-bold text-black mb-8 leading-tight tracking-tight">
                Transform Your Business with AI Automation
              </h1>
              <p className="fade-in-up delay-2 text-lg text-black/70 mb-16 leading-relaxed max-w-2xl mx-auto font-light">
                Intelligent chat agents, seamless lead generation, and powerful integrations that work 24/7 to grow your business.
              </p>
              <div className="fade-in-up delay-3 flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="group bg-black text-white px-8 py-3 hover:bg-gray-900 transition-all duration-300 text-sm font-semibold tracking-wider flex items-center gap-3 border border-black active:scale-95">
                  <span>START FREE TRIAL</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <button className="px-8 py-3 bg-white text-black hover:bg-gray-50 transition-all duration-300 text-sm font-semibold tracking-wider border border-black/30 hover:border-black active:scale-95">
                  VIEW DEMO
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 px-6 bg-white border-t border-black/10">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="group border-l-2 border-black pl-8 py-4 hover:border-black/60 transition-all duration-300">
                <div className="w-8 h-8 bg-black mb-8 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-black mb-4 tracking-tight">AI Chat Agents</h3>
                <p className="text-sm text-black/60 leading-relaxed font-light">
                  Deploy intelligent conversational AI that understands context, handles inquiries, and engages customers naturally.
                </p>
              </div>

              <div className="group border-l-2 border-black pl-8 py-4 hover:border-black/60 transition-all duration-300">
                <div className="w-8 h-8 bg-black mb-8 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-black mb-4 tracking-tight">Lead Generation</h3>
                <p className="text-sm text-black/60 leading-relaxed font-light">
                  Capture, qualify, and nurture leads automatically with AI-driven workflows that convert prospects into customers.
                </p>
              </div>

              <div className="group border-l-2 border-black pl-8 py-4 hover:border-black/60 transition-all duration-300">
                <div className="w-8 h-8 bg-black mb-8 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-black mb-4 tracking-tight">Sierra Integration</h3>
                <p className="text-sm text-black/60 leading-relaxed font-light">
                  Seamlessly connect with Sierra and other platforms to create a unified, powerful automation ecosystem.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 px-6 bg-white border-t border-black/10">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-24 items-center">
              <div>
                <h2 className="text-6xl font-bold text-black mb-8 leading-tight">
                  Why Choose TRW.ai?
                </h2>
                <p className="text-base text-black/60 mb-12 leading-relaxed font-light">
                  We combine cutting-edge AI technology with practical business solutions to deliver measurable results.
                </p>
                <div className="space-y-8">
                  <div className="group flex items-start gap-4">
                    <CheckCircle className="w-5 h-5 text-black flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" />
                    <div>
                      <h4 className="font-semibold text-black mb-2">24/7 Automation</h4>
                      <p className="text-sm text-black/60 font-light">Your AI agents work around the clock, never missing an opportunity.</p>
                    </div>
                  </div>
                  <div className="group flex items-start gap-4">
                    <CheckCircle className="w-5 h-5 text-black flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" />
                    <div>
                      <h4 className="font-semibold text-black mb-2">Easy Integration</h4>
                      <p className="text-sm text-black/60 font-light">Connect with your existing tools and workflows in minutes.</p>
                    </div>
                  </div>
                  <div className="group flex items-start gap-4">
                    <CheckCircle className="w-5 h-5 text-black flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" />
                    <div>
                      <h4 className="font-semibold text-black mb-2">Proven Results</h4>
                      <p className="text-sm text-black/60 font-light">Join businesses that have increased conversions by up to 300%.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border border-black/20 p-12 bg-white">
                <div className="flex items-start gap-6 mb-12 pb-12 border-b border-black/10">
                  <div className="w-10 h-10 bg-black rounded flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-black">10,000+</div>
                    <div className="text-xs text-black/60 font-medium tracking-wide mt-2">CONVERSATIONS HANDLED DAILY</div>
                  </div>
                </div>
                <div className="flex items-start gap-6 mb-12 pb-12 border-b border-black/10">
                  <div className="w-10 h-10 bg-black rounded flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-black">85%</div>
                    <div className="text-xs text-black/60 font-medium tracking-wide mt-2">LEAD QUALIFICATION ACCURACY</div>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-10 h-10 bg-black rounded flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-black">&lt;2 min</div>
                    <div className="text-xs text-black/60 font-medium tracking-wide mt-2">AVERAGE RESPONSE TIME</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 px-6 bg-black">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-6xl font-bold text-white mb-8 leading-tight">
              Ready to Automate Your Business?
            </h2>
            <p className="text-lg text-white/70 mb-12 leading-relaxed font-light">
              Start your free trial today and see the difference AI automation can make.
            </p>
            <button className="group bg-white text-black px-8 py-3 hover:bg-gray-100 transition-all duration-300 text-sm font-semibold tracking-wider inline-flex items-center gap-3 border border-white active:scale-95">
              GET STARTED NOW
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-black/10 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3 group">
              <Bot className="w-5 h-5 text-black transition-transform duration-300 group-hover:scale-110" />
              <span className="text-sm font-semibold text-black tracking-tight">TRW.ai</span>
            </div>
            <p className="text-black/50 text-xs tracking-wide">
              © 2025 TRW.AI. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
