import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Calendar, ChevronRight, FileText } from 'lucide-react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { format } from 'date-fns';

const Dashboard = () => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const res = await axios.get('/meetings');
        setMeetings(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMeetings();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-slate-400">Your recent meetings</p>
          </div>
          <Link to="/upload">
            <motion.button whileHover={{ scale: 1.05 }} className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-medium shadow-lg">
              + New Upload
            </motion.button>
          </Link>
        </header>

        {loading ? (
          <div className="h-64 flex justify-center items-center"><Loader /></div>
        ) : meetings.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-2xl border border-dashed border-slate-700">
            <p className="text-slate-400 text-lg mb-4">No meetings yet.</p>
            <Link to="/upload" className="text-indigo-400 hover:underline">Upload one now</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {meetings.map((m, i) => (
              <motion.div key={m._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Link to={`/summary/${m._id}`} className="block h-full">
                  <div className="glass-panel p-6 rounded-2xl h-full hover:border-indigo-500/50 transition duration-300 group flex flex-col">
                    <div className="flex justify-between mb-4">
                      <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400"><FileText size={24} /></div>
                      <span className={`text-xs px-2 py-1 rounded-full border ${
                        m.status === 'completed' ? 'text-green-400 border-green-500/20 bg-green-500/10' : 'text-yellow-400 border-yellow-500/20 bg-yellow-500/10'
                      }`}>{m.status}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 truncate">{m.title}</h3>
                    <div className="flex gap-4 text-xs text-slate-400 mb-4">
                      <span className="flex items-center gap-1"><Calendar size={12}/> {format(new Date(m.createdAt), 'MMM d')}</span>
                      <span className="flex items-center gap-1"><Clock size={12}/> {format(new Date(m.createdAt), 'h:mm a')}</span>
                    </div>
                    <p className="text-slate-400 text-sm line-clamp-3 mb-6 flex-1">{m.summary || "Processing..."}</p>
                    <div className="flex items-center text-indigo-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                      View Details <ChevronRight size={16} className="ml-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;