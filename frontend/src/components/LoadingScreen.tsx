const LOGO_SRC = '/assets/generated/salon-logo.dim_512x512.png';

interface LoadingScreenProps {
  progress?: number;
}

export default function LoadingScreen({ progress = 0 }: LoadingScreenProps) {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-charcoal">
      {/* Animated outer ring */}
      <div className="relative flex items-center justify-center mb-8">
        <div
          className="absolute rounded-full border-2 border-gold/20 animate-ping"
          style={{ width: '200px', height: '200px', animationDuration: '2s' }}
        />
        <div
          className="absolute rounded-full border border-gold/40 animate-spin"
          style={{
            width: '180px',
            height: '180px',
            borderTopColor: 'transparent',
            animationDuration: '3s',
          }}
        />
        {/* Logo */}
        <img
          src={LOGO_SRC}
          alt="Imagine Unisex Salon"
          className="h-30 w-30 md:h-40 md:w-40 object-contain relative z-10 animate-fade-in"
          style={{
            mixBlendMode: 'lighten',
            width: '140px',
            height: '140px',
          }}
        />
      </div>

      {/* Salon name */}
      <h1 className="font-serif text-2xl md:text-3xl font-bold text-cream tracking-widest mb-1 animate-fade-in">
        IMAGINE
      </h1>
      <p className="text-gold text-xs tracking-[0.35em] uppercase mb-8 animate-fade-in">
        Unisex Salon
      </p>

      {/* Progress bar */}
      <div className="w-48 md:w-64 h-0.5 bg-gold/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-gold/60 to-gold rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-cream/30 text-xs mt-4 tracking-widest uppercase animate-fade-in">
        The Ultimate Salon Experience
      </p>
    </div>
  );
}
