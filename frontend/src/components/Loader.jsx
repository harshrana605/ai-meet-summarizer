import { Loader2 } from 'lucide-react';

const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <Loader2 className="w-10 h-10 text-blue-500 animate-spin mb-3" />
      <p className="text-slate-400 text-sm animate-pulse">{text}</p>
    </div>
  );
};

export default Loader;