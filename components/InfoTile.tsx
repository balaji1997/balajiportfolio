export default function InfoTile() {
  return (

    <div id="home" className="p-40 md:flex justify-center pb-2 md:pb-[1rem] ">
      <div className="p-10 md:flex justify-center pb-2 mt-10">
  <img
    src="https://media.licdn.com/dms/image/v2/D4E03AQE6UBsczib_ew/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1697749032835?e=1730332800&v=beta&t=EKP5HI34YdujdChTP7zPYibmfrW5g4xuu3wQHnr1xT0"
    className="rounded-full object-cover h-72 w-72"
  />
</div>

      <div className="py-[8rem] font-medium md:flex flex-col items-start justify-center p-8">
        <div className="mt-2 text-2xl md:text-4xl text-slate-700 ml-48">Hello, I'm</div>
        <div className="border-b-4 border-teal-400 pt-7 md:text-5xl text-slate-800">
          Balaji Balasubramaniam
        </div>
        <div className="pt-7 text-4xl text-slate-700 pb-7 ml-28">
          Software Engineer
        </div>
        <div className="md:flex justify-center ">
        <a
          href="#aboutsection"
          className="border-2 rounded-md text-white font-bold md:text-xl bg-teal-500 hover:bg-teal-400  px-1 py-1 ml-52"
        >
          My Journey
        </a>
        </div>
      </div>
    </div>
  );
}
