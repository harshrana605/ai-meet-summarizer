import { useState } from 'react';
import axios from 'axios';
import { Upload, FileAudio, AlertCircle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const FileUploader = ({ onUploadSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate size (optional check, though busboy handles large files)
    if (file.size > 500 * 1024 * 1024) { // 500MB Limit check
        toast.error("File is too large (Max 500MB)");
        return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      // Send directly to backend
      const res = await axios.post('/meetings/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success("Upload started! Processing in background.");
      onUploadSuccess(); // Refresh list
    } catch (error) {
      console.error(error);
      toast.error("Upload failed. Please try again.");
    } finally {
      setLoading(false);
      // Reset input
      e.target.value = null;
    }
  };

  return (
    <div className="glass p-8 rounded-xl text-center border-dashed border-2 border-slate-600 hover:border-blue-500 transition-colors group">
      <input 
        type="file" 
        id="fileInput" 
        className="hidden" 
        accept="audio/*,video/*"
        onChange={handleFileChange}
        disabled={loading}
      />
      
      <label htmlFor="fileInput" className="cursor-pointer flex flex-col items-center gap-4">
        {loading ? (
          <Loader2 className="w-12 h-12 animate-spin text-blue-400" />
        ) : (
          <Upload className="w-12 h-12 text-slate-400 group-hover:text-blue-400 transition" />
        )}
        
        <div className="text-lg font-medium text-white">
          {loading ? "Uploading & Processing..." : "Click to Upload Recording"}
        </div>
        <div className="text-sm text-slate-400">
          MP4, MP3, WAV (Max 500MB)
        </div>
      </label>
    </div>
  );
};

export default FileUploader;     // hello i made changes 