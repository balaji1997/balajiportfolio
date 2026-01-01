import { useEffect, useState } from "react";

function useTypewriter(text: string, speed = 80) {
  const [output, setOutput] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setOutput(text.slice(0, index + 1));
      index++;
      if (index === text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return output;
}

export default function InfoTile() {
  const name = useTypewriter("Balaji Balasubramaniam", 75);

  return (
    <section
      id="home"
      className="w-full min-h-screen bg-gray-300 flex flex-col md:flex-row items-center justify-center px-6 md:px-20 pt-28"
    >
      {/* Profile Image */}
      <div className="w-full md:w-1/2 flex justify-center mb-10 md:mb-0">
        <img
          src="/assets/Profile.jpg"
          alt="Balaji Profile"
          className="w-40 h-40 md:w-72 md:h-72 rounded-full object-cover shadow-xl"
        />
      </div>

      {/* Text Content */}
      <div className="w-full md:w-1/2 flex flex-col items-center text-center">
        {/* Hello */}
        <p className="text-2xl md:text-4xl text-slate-600 animate-fadeIn">
          Hello, I&apos;m
        </p>

        {/* Name */}
        <h1 className="mt-5 text-2xl md:text-5xl font-semibold text-slate-800">
          <span className="border-b-4 border-teal-400 pb-2">
            {name}
          </span>
        </h1>

        {/* Role */}
        <p className="mt-6 text-3xl md:text-4xl text-slate-700 tracking-wide animate-slideUp">
          Software Engineer
        </p>

        {/* CTA */}
        <a
  href="#aboutsection"
  className="mt-12 inline-block bg-teal-500 text-white font-semibold px-8 py-3 rounded-lg
             transition-all duration-300
             animate-float
             hover:animate-none hover:bg-teal-400 hover:shadow-xl hover:-translate-y-1"
>
  My Journey
</a>
      </div>
    </section>
  );
}
