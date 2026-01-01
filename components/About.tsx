import React from "react";

export default function About() {
  return (
    <div
      id="aboutsection"
      className="px-6 md:px-32 py-16 w-full md:flex flex-col bg-gray-300"
    >
      <div className="w-full flex flex-col items-center border-3 text-3xl p-4 rounded-md shadow my-10 bg-gray-500">
        <div className="text-3xl font-semibold">About</div>
        <div className="border-b-4 border-teal-800 w-10"></div>
      </div>

      <div className="md:flex items-start">
        <div className="w-full md:w-[50%] md:flex flex-col py-3">
          <div className="pt-8 md:pt-0 pb-7 w-full text-3xl">
            <span className="border-b-4 border-teal-400">Skill-Set</span>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:flex flex-col space-y-2">
              <div className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[60%] p-4 my-0.5">
                <p className="text-white text-center">Java, Spring Boot</p>
              </div>
              <div className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[60%] p-4 my-0.5">
                <p className="text-white text-center">Typescript, React</p>
              </div>
              <div className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[60%] p-4 my-0.5">
                <p className="text-white text-center">Jenkins, Ansible</p>
              </div>
              <div className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[60%] p-4 my-0.5">
                <p className="text-white text-center">Docker, K8s, AWS</p>
              </div>
              <div className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[60%] p-4 my-0.5">
                <p className="text-white text-center">
                  JIRA, Git, Bitbucket, Maven
                </p>
              </div>
            </div>
            <div className="md:flex flex-col space-y-2">
              <div className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[60%] p-4 my-0.5">
                <p className="text-white text-center">SonarQube</p>
              </div>
              <div className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[60%] p-4 my-0.5">
                <p className="text-white text-center">RDBMS, NoSQL DB</p>
              </div>
              <div className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[60%] p-4 my-0.5">
                <p className="text-white text-center">Bash, Linux</p>
              </div>
              <div className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[60%] p-4 my-0.5">
                <p className="text-white text-center">SQL</p>
              </div>
              <div className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[60%] p-4 my-0.5">
                <p className="text-white text-center">Python</p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full md:w-[50%] md:flex flex-col py-6 bg-gray-800">
          <div className="pt-10 md:pt-0 pb-7 text-3xl ml-[35%] text-white">
            <span className="border-b-4 border-teal-400">About Me</span>
          </div>
          <div className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-full w-[85%] p-4 my-0.5 ml-[8%] text-white text-center">
            <div className="">
              I'm a <span className="text-teal-400">Software Engineer</span>{" "}
              <span>
                {" "}
                with overall four years of experience at MNC, specializing in
                developing full-stack applications that drive business growth.
              </span>
            </div>

            {/* I’m a dedicated
            <span className="text-teal-400">Software Engineer</span> <span> with over
            three years of experience in developing full-stack applications that
            drive business growth.</span> */}
          </div>
          <div
            className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[85%] p-4 my-0.5 ml-[8%] text-white"
            style={{ textAlign: "center" }}
          >
            I hold a Master’s degree in Software Design with Cloud Native
            Computing, equipping me with the knowledge to build scalable,
            efficient, and secure applications.
          </div>

          <div
            className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[85%] p-4 my-0.5 ml-[8%] text-white"
            style={{ textAlign: "center" }}
          >
            Outside of work, I enjoy playing team sports like cricket and
            badminton, where teamwork and strategy are just as important as they
            are in software development.
          </div>
          <div
            className="md:flex flex-col items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg w-[85%] p-4 my-0.5 ml-[8%] text-white"
            style={{ textAlign: "center" }}
          >
            I’m always looking to connect with like-minded professionals and
            explore new opportunities for growth and collaboration.
          </div>
        </div>
      </div>
    </div>
  );
}
