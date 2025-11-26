import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { ArrowLeft, CheckSquare, BrainCircuit, FileText } from 'lucide-react';

const MeetingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await axios.get(`/meetings/${id}`);
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) return <div className="p-10 text-center">Loading details...</div>;
  if (!data) return <div className="p-10 text-center">Meeting not found</div>;

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar />
      <div className="max-w-5xl mx-auto p-6">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6">
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <h1 className="text-4xl font-bold mb-2">{data.title}</h1>
        <p className="text-slate-400 mb-8 text-sm">Processed on {new Date(data.createdAt).toLocaleString()}</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Summary & Decisions */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass p-6 rounded-xl">
              <div className="flex items-center gap-2 mb-4 text-blue-400">
                <BrainCircuit /> <h2 className="text-xl font-bold">AI Summary</h2>
              </div>
              <p className="leading-relaxed text-slate-200">{data.summary}</p>
            </div>

            <div className="glass p-6 rounded-xl">
              <div className="flex items-center gap-2 mb-4 text-purple-400">
                <FileText /> <h2 className="text-xl font-bold">Full Transcript</h2>
              </div>
              <div className="max-h-96 overflow-y-auto text-sm text-slate-400 whitespace-pre-wrap bg-black/20 p-4 rounded-lg">
                {data.transcript}
              </div>
            </div>
          </div>

          {/* Sidebar: Tasks & Decisions */}
          <div className="space-y-6">
            <div className="glass p-6 rounded-xl">
              <div className="flex items-center gap-2 mb-4 text-green-400">
                <CheckSquare /> <h2 className="text-xl font-bold">Action Items</h2>
              </div>
              <ul className="space-y-4">
                {data.tasks.map((task, idx) => (
                  <li key={idx} className="bg-white/5 p-3 rounded border-l-2 border-green-500">
                    <p className="font-medium text-sm">{task.task}</p>
                    <div className="flex justify-between mt-2 text-xs text-slate-400">
                      <span>{task.owner}</span>
                      <span>{task.dueDate}</span>
                    </div>
                  </li>
                ))}
                {data.tasks.length === 0 && <p className="text-slate-500">No tasks detected.</p>}
              </ul>
            </div>

            <div className="glass p-6 rounded-xl">
               <h2 className="text-xl font-bold mb-4 text-yellow-400">Key Decisions</h2>
               <ul className="list-disc pl-5 space-y-2 text-slate-300">
                 {data.decisions.map((d, i) => <li key={i}>{d}</li>)}
                 {data.decisions.length === 0 && <li className="text-slate-500 list-none">No key decisions detected.</li>}
               </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MeetingDetail;