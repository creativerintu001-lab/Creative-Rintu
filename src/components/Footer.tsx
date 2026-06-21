export default function Footer() {
  return (
    <footer className="bg-bg-main py-12 px-4 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-display font-bold text-2xl tracking-tight text-white flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-bg-maintext-sm">C</span>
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
