export default function InfoTile() {
  return (
    <div
      id="home"
      className="md:p-20 flex md:flex-row flex-col justify-center items-center pb-2 w-full"
    >
      <div className="flex justify-center items-center w-full md:w-1/2 p-20">
        <img
          src="https://media.licdn.com/dms/image/v2/D4E35AQHC-FZ15VNGmA/profile-framedphoto-shrink_400_400/profile-framedphoto-shrink_400_400/0/1738221785361?e=1739707200&v=beta&t=5X-xBCk0Bgt2NgWjyrh5_UEHeZkDFyrcLWiveBKySo8"
          className="rounded-full object-cover"
        />
      </div>

      <div className="py-8 md:py-[8rem] font-medium md:flex flex-col items-start justify-center p-8 w-full md:w-1/2">
        <div className="mt-2 text-2xl md:text-4xl text-slate-700 text-center w-full">
          Hello, I'm
        </div>
        <div className="border-b-4 border-teal-400 pt-7 text-2xl md:text-5xl text-slate-800 text-center">
          Balaji Balasubramaniam
        </div>
        <div className="pt-7 text-4xl text-slate-700 pb-7 text-center w-full">
          Software Engineer
        </div>
        <div className="flex justify-center w-full">
          <a
            href="#aboutsection"
            className="border-2 rounded-md text-white font-bold md:text-xl bg-teal-500 hover:bg-teal-400  px-1 py-1 text-center w-fit"
          >
            My Journey
          </a>
        </div>
      </div>
    </div>
  );
}
