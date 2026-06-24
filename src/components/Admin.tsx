import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Upload, Type, Layout, Pencil, Save, X } from 'lucide-react';
import { compressImage } from '../utils/imageUtils';
import { useSiteContent, saveSiteContent, SiteContent } from '../store/contentStore';
import { usePortfolioItems, savePortfolioItem } from '../store/portfolioStore';
import type { PortfolioItem } from '../types';

function AdminProjectCard({ item }: { item: PortfolioItem }) {
  const [coverImage, setCoverImage] = useState(() => {
    return localStorage.getItem(`portfolio_cover_${item.id}`) || item.image;
  });
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isEditingInfo, setIsEditingInfo] = useState(false);
  const [formData, setFormData] = useState<Partial<PortfolioItem>>({
    title: item.title,
    category: item.category,
    client: item.client,
    year: item.year,
    description: item.description
  });

  const saveImage = () => {
    if (pendingImage) {
      try {
        localStorage.setItem(`portfolio_cover_${item.id}`, pendingImage);
        setCoverImage(pendingImage);
        window.dispatchEvent(new Event(`portfolio_cover_updated_${item.id}`));
        savePortfolioItem(item.id, { image: pendingImage }); // Also save to store
        setPendingImage(null);
      } catch (e) {
        alert("Storage full! Please clear your browser data or try a smaller image.");
        console.error(e);
      }
    }
  };

  const saveInfo = async () => {
    await savePortfolioItem(item.id, formData);
    setIsEditingInfo(false);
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
    <div className="group block relative bg-bg-secondary p-4 rounded-3xl border border-white/5">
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
               Manage Inner Pages
             </Link>
           )}
        </div>
      </div>
      
      <div className="mt-4 px-2">
        {!isEditingInfo ? (
          <>
            <div className="flex justify-between items-start mb-1">
              <h3 className="text-lg font-bold">{item.title}</h3>
              <button onClick={() => setIsEditingInfo(true)} className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors" title="Edit Info">
                <Pencil size={14} />
              </button>
            </div>
            <p className="text-sm text-text-muted">{item.category}</p>
          </>
        ) : (
          <div className="space-y-3 mt-4 bg-white/5 p-4 rounded-xl border border-white/10">
            <input 
              type="text" 
              value={formData.title} 
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-sm text-white focus:border-primary focus:outline-none"
              placeholder="Project Title"
            />
            <input 
              type="text" 
              value={formData.category} 
              onChange={e => setFormData({ ...formData, category: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-sm text-white focus:border-primary focus:outline-none"
              placeholder="Category"
            />
            <div className="grid grid-cols-2 gap-2">
              <input 
                type="text" 
                value={formData.client || ''} 
                onChange={e => setFormData({ ...formData, client: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-sm text-white focus:border-primary focus:outline-none"
                placeholder="Client Name"
              />
              <input 
                type="text" 
                value={formData.year || ''} 
                onChange={e => setFormData({ ...formData, year: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-sm text-white focus:border-primary focus:outline-none"
                placeholder="Year"
              />
            </div>
            <textarea 
              value={formData.description || ''} 
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-sm text-white focus:border-primary focus:outline-none min-h-[80px]"
              placeholder="Project Description"
            />
            <div className="flex gap-2 justify-end pt-2">
              <button onClick={() => setIsEditingInfo(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white" title="Cancel">
                <X size={16} />
              </button>
              <button onClick={saveInfo} className="px-4 py-2 bg-primary text-black font-bold text-xs rounded-lg hover:bg-white transition-colors uppercase tracking-wider flex items-center gap-2">
                <Save size={14} /> Save
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SiteContentEditor() {
  const content = useSiteContent();
  const [formData, setFormData] = useState<SiteContent>(content);
  const [isSaving, setIsSaving] = useState(false);

  // Sync state if it changes externally
  React.useEffect(() => {
    setFormData(content);
  }, [content]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    await saveSiteContent(formData);
    setIsSaving(false);
  };

  const handleImageUpload = (name: keyof SiteContent, file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        if (e.target?.result) {
          try {
             const compressed = await compressImage(e.target.result as string, 800);
             setFormData(prev => ({ ...prev, [name]: compressed }));
          } catch (err) {
             setFormData(prev => ({ ...prev, [name]: e.target.result as string }));
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const InputRow = ({ label, name, textarea = false }: { label: string, name: keyof SiteContent, textarea?: boolean }) => (
    <div className="mb-6">
      <label className="block text-sm font-bold text-white mb-2">{label}</label>
      {textarea ? (
        <textarea
          name={name}
          value={formData[name]}
          onChange={handleChange}
          className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-white/30 focus:outline-none focus:border-primary transition-colors min-h-[120px]"
        />
      ) : (
        <input
          type="text"
          name={name}
          value={formData[name]}
          onChange={handleChange}
          className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-white/30 focus:outline-none focus:border-primary transition-colors"
        />
      )}
    </div>
  );

  const ImageUploadRow = ({ label, name }: { label: string, name: keyof SiteContent }) => (
    <div className="mb-6">
      <label className="block text-sm font-bold text-white mb-2">{label}</label>
      <div className="flex items-center gap-4">
         {formData[name] && (
            <img src={formData[name]} alt="preview" className="w-16 h-16 rounded-xl object-cover bg-white/5 border border-white/10" />
         )}
         <div className="flex-1 relative">
           <input 
             type="file"
             accept="image/*"
             onChange={(e) => { if (e.target.files?.[0]) handleImageUpload(name, e.target.files[0]) }}
             className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
           />
           <div className="flex items-center justify-center gap-2 w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white hover:bg-white/10 transition-colors pointer-events-none">
             <Upload size={18} /> <span className="text-sm font-bold">Upload Image</span>
           </div>
         </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 mb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
           <h2 className="text-2xl font-bold font-display mb-2 flex items-center gap-2">
             <Type className="text-primary" size={24} /> Site Content Editor
           </h2>
           <p className="text-text-muted text-sm">Update text across the entire website instantly.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="px-8 py-4 bg-primary text-black font-bold uppercase tracking-widest text-sm rounded-full hover:bg-white transition-colors disabled:opacity-50"
        >
          {isSaving ? 'Saving...' : 'Save All Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-2">
        <div>
          <h3 className="text-xl font-bold mb-6 pb-2 border-b border-white/10">Hero Section</h3>
          <InputRow label="Hero Title (HTML allowed for styling)" name="heroTitle" />
          <InputRow label="Hero Subtitle" name="heroSubtitle" textarea />
          
          <h3 className="text-xl font-bold mb-6 pb-2 border-b border-white/10 mt-10">Statistics</h3>
          <div className="grid grid-cols-2 gap-4">
             <InputRow label="Experience Years" name="experienceYears" />
             <InputRow label="Projects Delivered" name="projectsDelivered" />
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-6 pb-2 border-b border-white/10">About Section</h3>
          <InputRow label="About Title (HTML allowed)" name="aboutTitle" />
          <InputRow label="Introduction Name/Title" name="aboutIntro" />
          <InputRow label="About Paragraph 1" name="aboutP1" textarea />
          <InputRow label="About Paragraph 2" name="aboutP2" textarea />
          <div className="grid grid-cols-2 gap-4">
            <ImageUploadRow label="Profile Picture" name="aboutImage" />
            <ImageUploadRow label="Workspace Image" name="aboutWorkspaceImage" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'content' | 'portfolio'>('content');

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
          <p className="text-text-muted max-w-lg leading-relaxed mb-8">
            Manage your site content and portfolio projects. Changes are saved locally and reflect instantly.
          </p>

          <div className="flex gap-4 border-b border-white/10 pb-4">
             <button 
               onClick={() => setActiveTab('content')}
               className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm tracking-wider uppercase transition-colors ${activeTab === 'content' ? 'bg-white text-black' : 'bg-white/5 text-white hover:bg-white/10'}`}
             >
               <Type size={18} /> Edit Content
             </button>
             <button 
               onClick={() => setActiveTab('portfolio')}
               className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm tracking-wider uppercase transition-colors ${activeTab === 'portfolio' ? 'bg-white text-black' : 'bg-white/5 text-white hover:bg-white/10'}`}
             >
               <Layout size={18} /> Manage Portfolio
             </button>
          </div>
        </motion.div>

        {activeTab === 'content' && (
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <SiteContentEditor />
           </motion.div>
        )}

        {activeTab === 'portfolio' && (
          <PortfolioGridEditor />
        )}
      </div>
    </div>
  );
}

function PortfolioGridEditor() {
  const items = usePortfolioItems();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {items.map((item, idx) => (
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
  );
}
