import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ChannelCard({ channel, isActive, onClick, variant = 'channel' }) {
  // variant: 'channel' (circular) or 'movie' (large poster)
  const isMovie = variant === 'movie' || channel.type === 'movie';

  return (
    <motion.div
      className={`relative cursor-pointer ${
        isMovie ? 'w-48 h-72' : 'w-32 h-32'
      }`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      animate={isActive ? { scale: 1.1, boxShadow: '0 0 20px #00f2ff' } : {}}
      transition={{ type: 'spring', stiffness: 300 }}
      onClick={onClick}
    >
      {channel.logo ? (
        <Image
          src={channel.logo}
          alt={channel.name}
          fill
          className={`object-cover ${isMovie ? 'rounded-lg' : 'rounded-full'}`}
        />
      ) : (
        <div className={`w-full h-full bg-gray-800 ${isMovie ? 'rounded-lg' : 'rounded-full'} flex items-center justify-center text-center p-2`}>
          <span className="text-sm">{channel.name}</span>
        </div>
      )}
      {/* Optional title overlay for movies */}
      {isMovie && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2 rounded-b-lg">
          <p className="text-sm font-bold truncate">{channel.name}</p>
        </div>
      )}
    </motion.div>
  );
}