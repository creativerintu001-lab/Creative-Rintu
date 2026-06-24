import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ImagePlus, Trash2 } from 'lucide-react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { compressImage } from '../utils/imageUtils';
import { get, set } from 'idb-keyval';
import { usePortfolioItem } from '../store/portfolioStore';

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const isAdmin = new URLSearchParams(location.search).get('admin') === 'true';
  
  const project = usePortfolioItem(Number(id));

  const [uploadedImages, setUploadedImages] = useState<string[]>(
    project ? (project.fullImages || []).filter(img => img !== project.image) : []
  );
  const [pendingImages, setPendingImages] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (project) {
      get(`project_images_${project.id}`).then((stored) => {
        if (stored && Array.isArray(stored) && stored.length > 0) {
          setUploadedImages(stored);
        } else {
          // If no stored images, attempt to read from localStorage as fallback
          const localStored = localStorage.getItem(`project_images_${project.id}`);
          if (localStored) {
            try {
               const parsed = JSON.parse(localStored);
               if (parsed && parsed.length > 0) {
                 setUploadedImages(parsed);
                 set(`project_images_${project.id}`, parsed); // Migrate to idb
               }
            } catch (e) {}
          }
        }
      }).catch(err => console.error("Failed to load from IndexedDB", err));
    }
  }, [project]);

  const addPendingImages = (newImages: string[]) => {
    setPendingImages(prev => [...prev, ...newImages]);
  };

  const handleSave = async () => {
    const updated = [...uploadedImages, ...pendingImages];
    setUploadedImages(updated);
    setPendingImages([]);
    if (project) {
      try {
        await set(`project_images_${project.id}`, updated);
        // Also update local storage for backward compatibility if small enough
        try { localStorage.setItem(`project_images_${project.id}`, JSON.stringify(updated)); } catch(e) {}
      } catch (e) {
        alert("Storage error! Could not save the images.");
        console.error(e);
      }
    }
  };

  const handleDeleteImage = async (index: number) => {
    if (index < uploadedImages.length) {
      const updated = uploadedImages.filter((_, i) => i !== index);
      setUploadedImages(updated);
      if (project) {
        try {
          await set(`project_images_${project.id}`, updated);
          try { localStorage.setItem(`project_images_${project.id}`, JSON.stringify(updated)); } catch(e) {}
        } catch (e) {
          console.error(e);
        }
      }
    } else {
      const pendingIndex = index - uploadedImages.length;
      setPendingImages(prev => prev.filter((_, i) => i !== pendingIndex));
    }
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const filesArray = Array.from(files);
    
    const processedImages = await Promise.all(
      filesArray.filter(file => file.type.startsWith('image/')).map(async (file) => {
        try {
          const dataUrl = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target?.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
          // Attempt compression, fallback to original dataUrl if it fails
          try {
            return await compressImage(dataUrl, 1200);
          } catch {
            return dataUrl;
          }
        } catch (err) {
          console.error("Failed to read image file", err);
          return null;
        }
      })
    );
    
    const validImages = processedImages.filter((img): img is string => img !== null);
    
    if (validImages.length > 0) {
      addPendingImages(validImages);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 font-display">Project Not Found</h1>
          <button 
            onClick={() => navigate('/')}
            className="px-8 py-4 rounded-full border border-white/20 hover:bg-white hover:text-bg-main transition-colors uppercase tracking-widest text-sm font-bold"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const allDisplayImages = [...uploadedImages, ...pendingImages].filter(img => img !== project?.image);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      className="min-h-screen pt-32 pb-24 px-4 md:px-8"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex justify-between items-center mb-12">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 text-text-muted hover:text-white transition-colors group"
          >
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/40 transition-colors">
              <ArrowLeft size={18} />
            </div>
            <span className="uppercase tracking-widest text-sm font-bold">Back to Portfolio</span>
          </button>
          
          {isAdmin && pendingImages.length > 0 && (
            <button
              onClick={handleSave}
              className="px-6 py-3 rounded-full bg-primary text-black font-bold uppercase tracking-wider text-sm hover:bg-white transition-colors shadow-[0_0_20px_rgba(252,211,77,0.3)]"
            >
              Save Images
            </button>
          )}
        </div>

        <div className="mb-16">
          <span className="px-4 py-1.5 rounded-full border border-primary/20 text-primary text-sm font-medium tracking-wide uppercase inline-block mb-6 bg-primary/5">
            {project.category}
          </span>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            <div className="md:col-span-2">
              <h1 className="font-display text-5xl md:text-7xl font-bold mb-12 tracking-tight">{project.title}</h1>
              
              <h3 className="text-3xl font-display font-bold mb-6">Project Overview</h3>
              <p className="text-text-muted text-lg leading-relaxed font-light">
                {project.description || 'Detailed project overview coming soon. This project was focused on creating a modern, enduring visual language.'}
              </p>
            </div>
            
            <div className="space-y-8 bg-bg-secondary p-8 rounded-3xl border border-white/5 h-fit">
              {project.client && (
                <div>
                  <p className="text-text-muted text-sm uppercase tracking-widest mb-2 font-medium">Client</p>
                  <p className="font-semibold text-xl">{project.client}</p>
                </div>
              )}
              {project.year && (
                <div>
                  <p className="text-text-muted text-sm uppercase tracking-widest mb-2 font-medium">Year</p>
                  <p className="font-semibold text-xl">{project.year}</p>
                </div>
              )}
              <div>
                <p className="text-text-muted text-sm uppercase tracking-widest mb-2 font-medium">Services</p>
                <p className="font-semibold text-xl">{project.category}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8 md:space-y-12">
          {allDisplayImages.map((img, idx) => (
            <div key={idx} className="relative group">
              <img 
                src={img} 
                alt={`${project.title} detailed view ${idx + 1}`} 
                className="w-full rounded-[2rem] border border-white/5 shadow-2xl"
                loading="lazy"
              />
              {isAdmin && (
                <button
                  onClick={() => handleDeleteImage(idx)}
                  className="absolute top-6 right-6 w-12 h-12 rounded-full bg-red-500/80 hover:bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm z-10"
                  title="Delete image"
                >
                  <Trash2 size={20} />
                </button>
              )}
            </div>
          ))}

          {isAdmin && (
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`w-full border-2 border-dashed rounded-[2rem] p-16 flex flex-col items-center justify-center cursor-pointer transition-all duration-300
                ${isDragging 
                  ? 'border-primary bg-primary/5 text-primary' 
                  : 'border-white/20 bg-white/[0.02] text-text-muted hover:border-white/40 hover:bg-white/[0.04]'
                }`}
            >
              <input 
                type="file" 
                multiple 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef}
                onChange={(e) => handleFiles(e.target.files)}
              />
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <ImagePlus size={36} className={isDragging ? 'text-primary' : 'text-white/50'} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Upload Project Images</h3>
              <p className="text-center max-w-md mx-auto text-sm">
                Drag and drop your images here, or click to browse. Images will be saved locally to your device for this project.
              </p>
            </div>
          )}
        </div>
        
        <div className="mt-32 text-center border-t border-white/5 pt-16">
          <h2 className="text-3xl font-display font-bold mb-8">Ready to start your project?</h2>
          <button 
             onClick={() => {
               navigate('/');
               setTimeout(() => {
                 document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
               }, 100);
             }}
             className="px-10 py-5 rounded-full bg-primary text-bg-main font-bold hover:bg-white transition-all uppercase tracking-widest text-sm inline-flex items-center gap-3"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </motion.div>
  );
}
