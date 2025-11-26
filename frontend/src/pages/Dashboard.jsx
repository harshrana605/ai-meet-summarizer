import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import FileUploader from '../components/FileUploader';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import { format } from 'date-fns';
import { Clock, CheckCircle, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    fetchMeetings();
    
    // Poll every 5 seconds if there are processing items
    const interval = setInterval(() => {
        fetchMeetings();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        
        {/* Upload Section */}
        <div className="mb-12">
          <div className="max-w-xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">New Transcription</h2>
            <FileUploader onUploadSuccess={fetchMeetings} />
          </div>
        </div>

        {/* List Section */}
        <div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
             Your Meetings
          </h2>
          
          {loading ? (
            <Loader text="Loading your history..." />
          ) : meetings.length === 0 ? (
            <div className="text-center py-20 bg-white/5 rounded-xl border border-dashed border-slate-700">
                <p className="text-slate-400">No meetings yet. Upload one above!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {meetings.map((m) => (
                <Link 
                    to={m.status === 'completed' ? `/summary/${m._id}` : '#'} 
                    key={m._id} 
                    className={`glass p-6 rounded-xl transition relative overflow-hidden group ${m.status !== 'completed' ? 'cursor-default opacity-80' : 'hover:bg-white/10'}`}
                >
                  {/* Status Badges */}
                  <div className="absolute top-4 right-4">
                    {m.status === 'processing' && <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded flex items-center gap-1"><Clock size={12}/> Processing</span>}
                    {m.status === 'completed' && <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded flex items-center gap-1"><CheckCircle size={12}/> Ready</span>}
                    {m.status === 'failed' && <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded flex items-center gap-1"><AlertTriangle size={12}/> Failed</span>}
                  </div>

                  <h3 className="text-xl font-bold mb-2 truncate pr-20">{m.title}</h3>
                  <p className="text-slate-400 text-xs mb-4 uppercase tracking-wider">
                    {format(new Date(m.createdAt), 'MMM d, yyyy')}
                  </p>
                  
                  {m.status === 'processing' && (
                    <div className="animate-pulse space-y-2">
                        <div className="h-2 bg-slate-700 rounded w-full"></div>
                        <div className="h-2 bg-slate-700 rounded w-2/3"></div>
                        <p className="text-xs text-yellow-500 mt-2">AI is transcribing & summarizing...</p>
                    </div>
                  )}

                  {m.status === 'completed' && (
                      <>
                        <p className="text-slate-300 line-clamp-3 text-sm mb-4">
                            {m.summary || "No summary available."}
                        </p>
                        <div className="flex items-center gap-3 text-xs text-blue-300 border-t border-white/10 pt-4">
                            <span>{m.tasks?.length || 0} Tasks</span>
                            <span>•</span>
                            <span>{m.decisions?.length || 0} Decisions</span>
                        </div>
                      </>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 