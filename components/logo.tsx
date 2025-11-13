export function Logo() {
  return (
    <div className="relative group">
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
      <div className="relative flex items-center gap-3">
        {/* Logo Icon */}
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent rounded-xl rotate-6 group-hover:rotate-12 transition-transform"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-accent via-primary to-secondary rounded-xl -rotate-6 group-hover:-rotate-12 transition-transform opacity-70"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 relative z-10" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-background"
              />
              <path
                d="M2 17L12 22L22 17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-background"
              />
              <path
                d="M2 12L12 17L22 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-background"
              />
            </svg>
          </div>
        </div>

        {/* Logo Text */}
        <div className="flex flex-col leading-none">
          <span className="text-2xl font-black tracking-wider bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]">
            META
          </span>
          <span className="text-xl font-black tracking-widest text-foreground/90 -mt-1">GATE</span>
        </div>
      </div>
    </div>
  )
}
