import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Sparkles } from 'lucide-react';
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
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      
      <nav className="relative z-50 max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-gradient">MeetingAI</div>
        <div className="flex gap-4">
          <Link to="/login"><Button variant="secondary">Login</Button></Link>
          <Link to="/register"><Button>Get Started</Button></Link>
        </div>
      </nav>

      <section className="relative z-10 pt-20 pb-32 text-center px-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-indigo-300 mb-6">
          <Sparkles size={14} /> <span>Powered by Gemini AI</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 h-[160px] md:h-auto">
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
          Upload audio/video and let AI generate transcripts, summaries, and tasks in seconds.
        </p>

        <div className="flex justify-center gap-4">
          <Link to="/register"><Button className="text-lg px-8 py-4">Start for Free <ArrowRight size={20} /></Button></Link>
        </div>
      </section>

      <section className="py-20 bg-slate-900/50 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          <FeatureCard icon={Zap} title="Instant Transcription" desc="High accuracy speech-to-text conversion." />
          <FeatureCard icon={Sparkles} title="Smart Summaries" desc="Concise summaries of hour-long meetings." />
          <FeatureCard icon={Shield} title="Privacy First" desc="We do not store your media files permanently." />
        </div>
      </section>
    </div>
  );
};

export default Landing;