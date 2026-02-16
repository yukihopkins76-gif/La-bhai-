'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactPlayer from 'react-player';
import { IoClose } from 'react-icons/io5';

export default function VideoModal({ streamUrl, onClose }) {
  const modalRef = useRef(null);
  const playerRef = useRef(null);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {streamUrl && (
        <motion.div
          ref={modalRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="relative w-full max-w-6xl mx-4">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 text-white bg-neon-blue bg-opacity-20 hover:bg-opacity-40 rounded-full p-3 transition z-10"
              aria-label="Close"
            >
              <IoClose size={32} />
            </button>

            {/* Video Player */}
            <div className="relative pt-[56.25%] bg-black rounded-lg overflow-hidden">
              <ReactPlayer
                ref={playerRef}
                url={streamUrl}
                width="100%"
                height="100%"
                style={{ position: 'absolute', top: 0, left: 0 }}
                playing={true}
                controls={true}
                config={{
                  file: {
                    attributes: {
                      crossOrigin: 'anonymous',
                    },
                    forceHLS: true, // force HLS for .m3u8
                  },
                  youtube: {
                    playerVars: { showinfo: 1 },
                  },
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}