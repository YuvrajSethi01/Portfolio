export default function LeftContent() {
  return (
    <>
      {/* Readability Overlay - Dark cinematic gradient from left */}
      <div className="absolute inset-0 z-45 pointer-events-none bg-gradient-to-r from-black/65 via-black/20 to-transparent w-[80vw] md:w-[60vw]" />
      
      {/* Left Content Area */}
      <div className="absolute inset-y-0 left-0 z-50 flex flex-col justify-center px-8 md:px-16 lg:px-24 xl:px-32 w-full md:w-[60vw] max-w-4xl text-white">
        
        <p className="text-sm md:text-base tracking-[0.2em] text-[#A8CDE2] font-medium mb-6 uppercase">
          Full-Stack Engineer
        </p>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.85] tracking-wide mb-8 drop-shadow-2xl">
          YUVRAJ
          <br />
          SETHI
        </h1>

        <p className="text-lg md:text-xl lg:text-2xl text-white/80 font-light leading-relaxed max-w-lg mb-12 drop-shadow-md">
          Building scalable systems,
          <br />
          AI workflows, and immersive
          <br />
          digital experiences.
        </p>

        <div className="flex flex-col sm:flex-row gap-6">
          <button className="group relative px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 hover:border-white/40 transition-all duration-300 rounded-none overflow-hidden">
            <span className="relative z-10 text-sm tracking-widest uppercase font-medium">View Projects</span>
            <div className="absolute inset-0 h-full w-0 bg-white/10 transition-all duration-500 ease-out group-hover:w-full" />
          </button>
          
          <button className="group relative px-8 py-4 border border-white/20 hover:border-white/40 transition-all duration-300 rounded-none overflow-hidden">
            <span className="relative z-10 text-sm tracking-widest uppercase font-medium text-white/80 group-hover:text-white">Contact Me</span>
          </button>
        </div>

      </div>
    </>
  );
}
