import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Copy, Check, ArrowLeft, Calendar, BrainCircuit, ListTodo, FileText } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';

const MeetingDetail = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('summary');

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`/meetings/${id}`);
        setData(res.data);
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    fetch();
  }, [id]);

  if (loading) return <div className="flex h-screen bg-slate-950 items-center justify-center"><Loader /></div>;
  if (!data) return <div className="flex h-screen bg-slate-950 items-center justify-center text-white">Not Found</div>;

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <Link to="/dashboard" className="inline-flex items-center text-slate-400 hover:text-white mb-6">
          <ArrowLeft size={16} className="mr-2" /> Back
        </Link>
        
        <div className="flex flex-col md:flex-row justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{data.title}</h1>
            <div className="flex items-center gap-2 text-slate-400 text-sm"><Calendar size={14} /> {new Date(data.createdAt).toLocaleString()}</div>
          </div>
          <div className="flex gap-2">
            {['summary', 'transcript'].map(t => (
              <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-lg capitalize ${tab === t ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-400'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-panel p-8 rounded-2xl relative">
              <div className="flex items-center gap-3 mb-6 text-indigo-400">
                {tab === 'summary' ? <BrainCircuit size={24} /> : <FileText size={24} />}
                <h2 className="text-xl font-bold">{tab === 'summary' ? 'AI Summary' : 'Transcript'}</h2>
              </div>
              <button onClick={() => { navigator.clipboard.writeText(tab === 'summary' ? data.summary : data.transcript); toast.success('Copied!'); }} className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-400"><Copy size={16} /></button>
              <div className="max-h-[600px] overflow-y-auto custom-scrollbar">
                <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{tab === 'summary' ? data.summary : data.transcript}</p>
              </div>
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-6 text-green-400"><ListTodo size={24} /><h2 className="text-xl font-bold">Tasks</h2></div>
              <ul className="space-y-3">
                {data.tasks?.map((t, i) => (
                  <li key={i} className="bg-white/5 p-3 rounded-lg border border-white/5 flex gap-3">
                    <Check size={16} className="text-green-500 mt-1" />
                    <div><p className="text-sm text-slate-200">{t.task}</p><p className="text-xs text-slate-500 mt-1">{t.owner} • {t.dueDate}</p></div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MeetingDetail;