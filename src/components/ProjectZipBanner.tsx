import React, { useState } from 'react';
import { Download, X } from 'lucide-react';

export function ProjectZipBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (import.meta.env.PROD || import.meta.env.VITE_EXPORT_BUILD === 'true' || dismissed) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex items-center bg-[#1C1713] text-[#F6F3EC] border border-[#EBE3D2]/25 shadow-lg">
      <a
        href="/taj-furniture-website.zip"
        download="taj-furniture-website.zip"
        className="inline-flex items-center gap-2.5 h-12 sm:h-13 px-4 sm:px-5 hover:bg-[#3E4234] text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <Download className="w-4 h-4 text-[#EBE3D2] shrink-0" aria-hidden="true" />
        <span>Download Website ZIP</span>
      </a>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss download ZIP button"
        className="h-12 sm:h-13 w-10 inline-flex items-center justify-center border-l border-white/15 text-[#EBE3D2]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
