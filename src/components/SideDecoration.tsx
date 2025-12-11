const SideDecoration = () => {
  const repeatedText = Array(24).fill("KAIRO AI").join(" • ");

  return (
    <>
      {/* Left Side Decoration */}
      <div className="fixed left-0 top-0 bottom-0 w-14 hidden lg:flex items-center justify-center z-40 pointer-events-none border-r border-glass-border/30">
        <div className="h-full overflow-hidden">
          <div className="marquee-vertical">
            <span 
              className="text-primary/20 font-display text-sm font-bold tracking-[0.4em] whitespace-nowrap"
              style={{ 
                writingMode: 'vertical-rl',
                textOrientation: 'mixed',
                transform: 'rotate(180deg)',
                WebkitTextStroke: '1px hsl(43, 74%, 49%, 0.3)',
                color: 'transparent',
              }}
            >
              {repeatedText}
            </span>
            <span 
              className="text-primary/20 font-display text-sm font-bold tracking-[0.4em] whitespace-nowrap"
              style={{ 
                writingMode: 'vertical-rl',
                textOrientation: 'mixed',
                transform: 'rotate(180deg)',
                WebkitTextStroke: '1px hsl(43, 74%, 49%, 0.3)',
                color: 'transparent',
              }}
            >
              {repeatedText}
            </span>
          </div>
        </div>
      </div>

      {/* Right Side Decoration */}
      <div className="fixed right-0 top-0 bottom-0 w-14 hidden lg:flex items-center justify-center z-40 pointer-events-none border-l border-glass-border/30">
        <div className="h-full overflow-hidden">
          <div className="marquee-vertical-reverse">
            <span 
              className="text-primary/20 font-display text-sm font-bold tracking-[0.4em] whitespace-nowrap"
              style={{ 
                writingMode: 'vertical-rl',
                textOrientation: 'mixed',
                WebkitTextStroke: '1px hsl(43, 74%, 49%, 0.3)',
                color: 'transparent',
              }}
            >
              {repeatedText}
            </span>
            <span 
              className="text-primary/20 font-display text-sm font-bold tracking-[0.4em] whitespace-nowrap"
              style={{ 
                writingMode: 'vertical-rl',
                textOrientation: 'mixed',
                WebkitTextStroke: '1px hsl(43, 74%, 49%, 0.3)',
                color: 'transparent',
              }}
            >
              {repeatedText}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default SideDecoration;