interface GameMenuProps {
  onStartGame: () => void
  soundEnabled: boolean
  onToggleSound: () => void
}

// Volume On Icon Component
const VolumeOnIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
  </svg>
)

// Volume Off Icon Component
const VolumeOffIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="23" y1="9" x2="17" y2="15" />
    <line x1="17" y1="9" x2="23" y2="15" />
  </svg>
)

export function GameMenu({ onStartGame, soundEnabled, onToggleSound }: GameMenuProps) {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Sound Toggle */}
      <button
        onClick={onToggleSound}
        className="absolute top-4 right-4 z-10 p-3 rounded-full bg-raiku-neon/20 backdrop-blur-sm hover:bg-raiku-neon/30 transition-all duration-200 text-raiku-neon"
      >
        {soundEnabled ? (
          <VolumeOnIcon className="w-5 h-5" />
        ) : (
          <VolumeOffIcon className="w-5 h-5" />
        )}
      </button>

      {/* Main Menu Panel */}
      <div className="relative bg-gradient-to-br from-raiku-black/90 to-raiku-darkGrey/90 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-raiku-neon/30">
        {/* Raiku Logo */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <img 
              src="/raiku-logo.jpg" 
              alt="Raiku Logo" 
              className="w-20 h-20 rounded-2xl shadow-lg animate-float"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-raiku-neon/20 to-transparent animate-pulse" />
          </div>
        </div>

        {/* Game Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-raiku-white mb-2">
            Raiku
          </h1>
          <h2 className="text-2xl font-semibold text-raiku-neon">
            SLICER
          </h2>
        </div>

        {/* Instructions */}
        <div className="text-center mb-8">
          <p className="text-raiku-white/90 text-lg leading-relaxed px-4">
            Hold left mouse button and slice objects!
          </p>
          <p className="text-raiku-neon text-sm mt-2 font-medium">
            Stay sharp, don't miss.
          </p>
        </div>

        {/* Start Game Button */}
        <button
          onClick={onStartGame}
          className="w-full py-4 px-8 rounded-xl text-xl font-bold text-raiku-black bg-gradient-to-r from-raiku-neon via-raiku-white to-raiku-neon hover:from-raiku-white hover:via-raiku-neon hover:to-raiku-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-raiku-neon/50 hover:border-raiku-white/50"
        >
          START GAME
        </button>

        {/* Attribution */}
        <div className="mt-6 text-center">
          <p className="text-raiku-lightGrey/60 text-sm">
            Created by MiniMax Agent
          </p>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-4 left-4 w-3 h-3 bg-raiku-neon rounded-full animate-pulse" />
          <div className="absolute top-8 right-8 w-2 h-2 bg-raiku-white rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-6 left-6 w-4 h-4 bg-raiku-neon/50 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-4 right-12 w-2 h-2 bg-raiku-white/70 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
      </div>
    </div>
  )
}
