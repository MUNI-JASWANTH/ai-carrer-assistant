export default function LoadingScreen({ message = 'Loading...' }) {
  return (
    <div className="fixed inset-0 bg-navy-900 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        {/* Animated logo pulse */}
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-ai-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path
                d="M8 16C8 11.582 11.582 8 16 8s8 3.582 8 8-3.582 8-8 8"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="16" cy="16" r="3" fill="white" />
            </svg>
          </div>
          <div className="absolute inset-0 rounded-2xl bg-brand-500/40 animate-ping" />
        </div>

        <div className="text-center">
          <p className="text-white font-semibold text-lg">AI Career Assistant</p>
          <p className="text-slate-500 text-sm mt-1">{message}</p>
        </div>

        {/* Dots loader */}
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-brand-500"
              style={{ animation: `typing 1.2s ${i * 0.2}s steps(3) infinite` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
