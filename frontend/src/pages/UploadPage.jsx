import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileAudio, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';
import Button from '../components/Button';

const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      const interval = setInterval(() => setProgress((p) => (p >= 90 ? 90 : p + 10)), 500);

      // EXISTING BACKEND LOGIC
      await axios.post('/meetings/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      clearInterval(interval);
      setProgress(100);
      toast.success("Upload successful!");
      setTimeout(() => navigate('/dashboard'), 1500);

    } catch (error) {
      console.error(error);
      toast.error("Upload failed.");
      setLoading(false);
      setProgress(0);
    }
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f && (f.type.startsWith('audio/') || f.type.startsWith('video/'))) setFile(f);
    else toast.error("Audio/Video only");
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <main className="flex-1 p-10 flex flex-col justify-center items-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-2xl relative z-10">
          <h1 className="text-4xl font-bold text-center text-white mb-4">Upload Meeting</h1>
          
          <div 
            className={`glass-panel rounded-3xl p-10 border-2 border-dashed transition text-center ${file ? 'border-indigo-500/50' : 'border-slate-700 hover:border-indigo-400'}`}
            onDragOver={(e) => e.preventDefault()} onDrop={handleDrop}
          >
            <AnimatePresence mode="wait">
              {!file ? (
                <motion.div key="drop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-6 py-10">
                  <div className="p-6 bg-slate-800 rounded-full text-indigo-400"><UploadCloud size={48} /></div>
                  <p className="text-xl text-white">Drag & Drop file here</p>
                  <label className="cursor-pointer">
                    <input type="file" className="hidden" accept="audio/*,video/*" onChange={(e) => setFile(e.target.files[0])} />
                    <span className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500">Browse Files</span>
                  </label>
                </motion.div>
              ) : (
                <motion.div key="file" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-6">
                  <div className="flex items-center justify-between bg-slate-800/50 p-4 rounded-xl mb-8 border border-white/5">
                    <div className="flex items-center gap-4">
                      <FileAudio size={24} className="text-indigo-400" />
                      <div className="text-left"><p className="text-white font-medium">{file.name}</p></div>
                    </div>
                    {!loading && <button onClick={() => setFile(null)}><X size={20} className="text-slate-400" /></button>}
                  </div>
                  {loading ? (
                    <div className="space-y-2">
                      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <motion.div className="h-full bg-indigo-500" initial={{ width: "0%" }} animate={{ width: `${progress}%` }} />
                      </div>
                      <p className="text-indigo-300 animate-pulse text-sm">Uploading...</p>
                    </div>
                  ) : (
                    <Button onClick={handleUpload} className="w-full">Start Processing</Button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default UploadPage;