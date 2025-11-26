import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Sparkles, Github, Twitter, Linkedin } from 'lucide-react';
import Button from '../components/Button';

const FeatureCard = ({ icon: Icon, title, desc }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="glass-panel p-8 rounded-2xl relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 p-32 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16" />
    <div className="bg-slate-800/50 p-3 rounded-lg w-fit mb-4 text-indigo-400">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
    <p className="text-slate-400">{desc}</p>
  </motion.div>
);

const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden flex flex-col">
      {/* Background Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Navbar */}
      <nav className="relative z-50 max-w-7xl mx-auto px-6 py-6 w-full flex justify-between items-center">
        <div className="text-2xl font-bold text-gradient">MeetingAI</div>
        <div className="flex gap-4">
          <Link to="/login"><Button variant="secondary">Login</Button></Link>
          <Link to="/register"><Button>Get Started</Button></Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 text-center px-4 flex-1">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-indigo-300 mb-6">
            <Sparkles size={14} /> <span>Powered by AI</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight h-[160px] md:h-auto">
            Your meetings, <br />
            <span className="text-gradient">
              <Typewriter
                words={['Automated.', 'Summarized.', 'Actionable.']}
                loop={0}
                cursor cursorStyle='_' typeSpeed={70} deleteSpeed={50} delaySpeed={2000}
              />
            </span>
          </h1>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-8">
            Stop taking notes. Upload your audio or video, and let our AI generate accurate transcripts, summaries, and task lists in seconds.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register">
              <Button className="text-lg px-8 py-4 w-full sm:w-auto flex items-center gap-2">
                Get Started <ArrowRight size={20} />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-900/50 border-t border-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Everything you need</h2>
            <p className="text-slate-400">Streamline your workflow with powerful AI features.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard icon={Zap} title="Instant Transcription" desc="Advanced speech-to-text engines convert your meetings into text with high accuracy." />
            <FeatureCard icon={Sparkles} title="Smart Summaries" desc="Get the gist of hour-long meetings in a few paragraphs. No more re-watching videos." />
            <FeatureCard icon={Shield} title="Privacy First" desc="We don't store your media files. Once processed, your audio/video is permanently deleted." />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 border-t border-white/10 text-slate-400 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-bold text-white mb-4">MeetingAI</div>
              <p className="max-w-sm leading-relaxed">
                Transforming the way teams capture and organize meeting data. Secure, fast, and intelligent.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-indigo-400 cursor-pointer transition">Features</li>
                <li className="hover:text-indigo-400 cursor-pointer transition">Pricing</li>
                <li className="hover:text-indigo-400 cursor-pointer transition">Security</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-indigo-400 cursor-pointer transition">Privacy Policy</li>
                <li className="hover:text-indigo-400 cursor-pointer transition">Terms of Service</li>
                <li className="hover:text-indigo-400 cursor-pointer transition">Cookie Policy</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© 2024 MeetingAI. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition"><Github size={20} /></a>
              <a href="#" className="hover:text-white transition"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;