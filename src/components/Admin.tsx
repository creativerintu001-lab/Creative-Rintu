import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PORTFOLIO_ITEMS } from '../data';
import { Upload } from 'lucide-react';
import { compressImage } from '../utils/imageUtils';

function AdminProjectCard({ item }: { item: any }) {
  const [coverImage, setCoverImage] = useState(() => {
    return localStorage.getItem(`portfolio_cover_${item.id}`) || item.image;
  });
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const saveImage = () => {
    if (pendingImage) {
      try {
        localStorage.setItem(`portfolio_cover_${item.id}`, pendingImage);
        setCoverImage(pendingImage);
        window.dispatchEvent(new Event(`portfolio_cover_updated_${item.id}`));
        setPendingImage(null);
      } catch (e) {
        alert("Storage full! Please clear your browser data or try a smaller image.");
        console.error(e);
      }
    }
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        if (e.target?.result) {
          try {
            const compressed = await compressImage(e.target.result as string, 800);
            setPendingImage(compressed);
          } catch (err) {
            setPendingImage(e.target.result as string);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  return (
    <div className="group block relative">
      <div 
        className={`aspect-[4/3] rounded-2xl overflow-hidden bg-white/5 border relative ${isDragging ? 'border-primary' : 'border-white/10'}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <img src={pendingImage || coverImage} alt={item.title} className={`w-full h-full object-cover transition-transform duration-500 ${isDragging ? 'opacity-50 blur-sm' : 'group-hover:scale-105'}`} />
        <div className={`absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center backdrop-blur-sm ${isDragging || pendingImage ? 'opacity-100' : ''}`}>
           {!pendingImage && <Upload size={32} className="text-primary mb-2" />}
           <span className="text-white font-bold tracking-widest uppercase text-xs mb-4">
             {pendingImage ? 'Unsaved Cover Image' : 'Drop to update cover'}
           </span>
           {pendingImage ? (
             <div className="flex gap-2">
               <button onClick={saveImage} className="px-6 py-3 bg-primary text-black font-bold uppercase tracking-wider text-sm rounded-full pointer-events-auto hover:bg-white transition-colors">
                 Save Cover
               </button>
               <button onClick={() => setPendingImage(null)} className="px-6 py-3 bg-white/10 text-white font-bold uppercase tracking-wider text-sm rounded-full pointer-events-auto hover:bg-white/20 transition-colors">
                 Cancel
               </button>
             </div>
           ) : (
             <Link to={`/project/${item.id}?admin=true`} className="px-6 py-3 bg-primary text-black font-bold uppercase tracking-wider text-sm rounded-full pointer-events-auto">
               Manage Images
             </Link>
           )}
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-bold">{item.title}</h3>
        <p className="text-sm text-text-muted">{item.category}</p>
      </div>
    </div>
  );
}

export default function Admin() {
  return (
    <div className="pt-32 pb-24 min-h-screen px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight mb-4">
            Project <span className="font-serif text-primary italic font-normal">Backend</span>
          </h1>
          <p className="text-text-muted max-w-lg leading-relaxed">
            Select a project to access the drag-and-drop upload zone, or drag an image onto a project's cover to update it. This area is hidden from public visitors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {PORTFOLIO_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <AdminProjectCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
