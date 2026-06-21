export default function Footer() {
  return (
    <footer className="bg-bg-main py-12 px-4 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-display font-bold text-2xl tracking-tight text-white flex items-center gap-2">
          <img 
            src="/logo.png" 
            alt="CreativeRintu Logo" 
            className="w-8 h-8 object-contain rounded-sm"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <svg viewBox="0 0 100 100" className="w-8 h-8 fill-primary shrink-0 hidden">
            <path d="M10 100 L10 0 L90 0 L90 80 L48 80 L40 56 L66 56 L66 24 L34 24 L34 88 Z" />
          </svg>
          CreativeRintu
        </div>
        
        <div className="flex gap-6 text-sm text-text-muted font-light tracking-wide uppercase">
          <a href="#" className="hover:text-primary transition-colors">Instagram</a>
          <a href="#" className="hover:text-primary transition-colors">Behance</a>
          <a href="#" className="hover:text-primary transition-colors">Dribbble</a>
          <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
        </div>

        <div className="text-sm text-text-muted font-light">
          © {new Date().getFullYear()} CreativeRintu. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
