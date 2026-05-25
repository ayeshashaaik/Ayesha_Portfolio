import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      
      <section className="text-center max-w-3xl">
        
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Hi, I'm{" "}
          <span className="text-purple-500">
            Shaik Ayesha
          </span>
        </h1>

        <p className="mt-6 text-zinc-400 text-lg md:text-2xl leading-relaxed">
          Associate Software Engineer | Frontend Developer | 
          Java Full Stack Learner
        </p>

        <p className="mt-4 text-zinc-500 text-base md:text-lg">
          Passionate about building modern, responsive, and 
          creative web experiences.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          
          <button className="bg-purple-600 hover:bg-purple-700 transition-all px-6 py-3 rounded-full text-white font-medium">
            View Projects
          </button>

          <button className="border border-zinc-700 hover:border-purple-500 transition-all px-6 py-3 rounded-full">
            Download Resume
          </button>

        </div>

      </section>

    </main>
  );
}
