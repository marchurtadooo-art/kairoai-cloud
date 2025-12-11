const SideDecoration = () => {
  const repeatedText = Array(12).fill("KAIRO AI").join(" • ");

  return (
    <>
      {/* Left Side Decoration */}
      <div className="fixed left-0 top-0 bottom-0 w-12 hidden lg:flex items-center justify-center z-40 pointer-events-none">
        <div className="h-full flex items-center">
          <span 
            className="text-primary/10 font-display text-lg font-bold tracking-[0.3em] whitespace-nowrap"
            style={{ 
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              transform: 'rotate(180deg)'
            }}
          >
            {repeatedText}
          </span>
        </div>
      </div>

      {/* Right Side Decoration */}
      <div className="fixed right-0 top-0 bottom-0 w-12 hidden lg:flex items-center justify-center z-40 pointer-events-none">
        <div className="h-full flex items-center">
          <span 
            className="text-primary/10 font-display text-lg font-bold tracking-[0.3em] whitespace-nowrap"
            style={{ 
              writingMode: 'vertical-rl',
              textOrientation: 'mixed'
            }}
          >
            {repeatedText}
          </span>
        </div>
      </div>
    </>
  );
};

export default SideDecoration;
