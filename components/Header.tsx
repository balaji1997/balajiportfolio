import Image from "next/image";
import HamburgerIcon from "../public/hamburger.svg";
import { useEffect, useState } from "react";

export default function Header() {
  const [toggle, setToggle] = useState(false);
  const [activeLink, setActiveLink] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "aboutsection",
        "worksection",
        "contactsection",
      ];
      let currentSection = "";

      sections.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (window.scrollY >= sectionTop - sectionHeight / 3) {
            currentSection = sectionId;
          }
        }
      });

      setActiveLink(currentSection);
      if (currentSection) {
        window.history.pushState(null, "", `#${currentSection}`);  // New: Update URL hash when a section is in view
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <nav className="bg-gray-700 p-2 mt-0 fixed w-full z-10 h-20">
      <div className="p-7 justify-center flex gap-7 font-xs font-normal">
        <div className="flex justify-between w-full ">
          <div className="flex justify-center items-start text-white bg-gray-800 w-[150px] h-[35px] text-xl font-semibold border-solid border-teal-400 rounded-md px-4 py-1">
            <a href="/" className="flex items-center">
              <img
                src="/assets/logo.jpg"
                alt="Description of the image"
                className="h-11 w-auto relative top-[-10px]"
              />
            </a>
            <a href="/" className=" ml-4 cursor-pointer">
              Balaji
            </a>
          </div>
          <div className="font-medium justify-center text-white flex gap-7">
            <a
              href="/"
              className={`cursor-pointer px-3 hover:text-teal-400 ${
                activeLink === "home" ? "text-teal-400" : ""
              }`}
            >
              Home
            </a>
            <a
              href="#aboutsection"
              className={`cursor-pointer px-3 hover:text-teal-400 ${
                activeLink === "aboutsection" ? "text-teal-400" : ""
              }`}
            >
              About
            </a>
            <a
              href="#worksection"
              className={`cursor-pointer px-3 hover:text-teal-400 ${
                activeLink === "worksection" ? "text-teal-400" : ""
              }`}
            >
              Work
            </a>
            <a
              href="#contactsection"
              className={`cursor-pointer px-3 hover:text-teal-400 ${
                activeLink === "contactsection" ? "text-teal-400" : ""
              }`}
            >
              Contact
            </a>
            {/* <a href="/assets/Balaji_CV.pdf" download="Balaji_Balasubramaniam_CV">
            <button className="border-2 rounded-md border-gray-500 text-white text-center font-medium font-bold inline-flex items-center py-1 px-3 hover:bg-gray-600 mt-[-.8rem]">
              <svg
                className="fill-current w-4 h-3 mr-2"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
              >
                <path d="M13 8V2H7v6H2l8 8 8-8h-5zM0 18h20v2H0v-2z" />
              </svg>
              <span>Download CV</span>
            </button>
            </a> */}
          </div>
        </div>

        <div className="w-full justify-end md:hidden flex flex-col gap-2">
          <div
            className="flex items-start justify-between p-2"
            onClick={() => setToggle(!toggle)}
          >
            <div className="flex justify-center items-center bg-teal-400 w-[40px] h-[40px] text-xl font-semibold">
              <a href="/" className="cursor-pointer">
                Balaji
              </a>
            </div>
            {toggle ? (
              <div className="flex flex-col">
                <a href="/" className="cursor-pointer px-3 hover:text-teal-400">
                  Home
                </a>
                <a
                  href="#aboutsection"
                  className="cursor-pointer px-3 hover:text-teal-400"
                >
                  About
                </a>
                <a
                  href="#worksection"
                  className="cursor-pointer px-3 hover:text-teal-400"
                >
                  Work
                </a>
                <a
                  href="#contactsection"
                  className="cursor-pointer px-3 hover:text-teal-400"
                >
                  Contact
                </a>                
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  );
}
