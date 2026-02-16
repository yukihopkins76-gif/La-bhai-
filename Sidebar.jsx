'use client';

import { motion } from 'framer-motion';
import { 
  HiHome, 
  HiLive, 
  HiFilm, 
  HiSparkles, 
  HiMusicNote, 
  HiCog 
} from 'react-icons/hi';

const menuItems = [
  { name: 'Home', icon: HiHome },
  { name: 'Live TV', icon: HiLive },
  { name: 'Movies', icon: HiFilm },
  { name: 'Cartoons', icon: HiSparkles },
  { name: 'Music', icon: HiMusicNote },
  { name: 'Settings', icon: HiCog },
];

export default function Sidebar({ activeItem, setActiveItem }) {
  return (
    <aside className="fixed left-0 top-0 h-full w-20 bg-black border-r border-gray-800 flex flex-col items-center py-8 space-y-6 z-10">
      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeItem === item.name;
        return (
          <motion.button
            key={item.name}
            className={`relative p-3 rounded-lg text-gray-400 hover:text-neon-blue transition-colors ${
              isActive ? 'text-neon-blue' : ''
            }`}
            whileHover={{ scale: 1.1 }}
            animate={isActive ? { scale: 1.1 } : {}}
            onClick={() => setActiveItem(item.name)}
          >
            {isActive && (
              <motion.div
                className="absolute inset-0 rounded-lg border-2 border-neon-blue"
                layoutId="activeSidebarItem"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <Icon size={28} />
            <span className="sr-only">{item.name}</span>
          </motion.button>
        );
      })}
    </aside>
  );
}