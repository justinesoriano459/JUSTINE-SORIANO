export default function Footer() {
  return (
    <footer className="py-12 px-6 md:px-12 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Justine Soriano. All rights reserved.
          </p>
        </div>
        <div className="flex gap-8">
          <a href="#" className="text-xs font-mono text-gray-500 hover:text-white uppercase tracking-widest">Privacy</a>
          <a href="#" className="text-xs font-mono text-gray-500 hover:text-white uppercase tracking-widest">Terms</a>
          <a href="#" className="text-xs font-mono text-gray-500 hover:text-white uppercase tracking-widest">Site Map</a>
        </div>
        <div className="flex items-center gap-2 font-display text-sm font-bold">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          AVAILABLE FOR FREELANCE
        </div>
      </div>
    </footer>
  );
}
