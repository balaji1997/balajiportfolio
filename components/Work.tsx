export default function Work() {
  return (
    <div
      id="worksection"
      className="w-full pb-[-2.5rem] px-[10rem] gap-10 md:gap-[2.5rem] md:flex flex-col justify-between items-center"
    >
      <div className="w-full md:flex justify-center text-3xl p-4 rounded-md shadow my-10">
        <span className="border-b-4 border-teal-400">Work</span>
      </div>
      <div className="grid md:grid-cols-2 gap-4 ml-[17.5%]">
        <div className="flex flex-col space-y-12">
          {/* Flip card for Project-1 Insurance domain*/}
          <div className="flex ml-[-60%] space-x-1 justify-center">
            <div className="group h-76 w-60 [perspective:1000px]">
              <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front Side */}

                <div className="flex justify-center h-full rounded-xl object-cover shadow-xl shadow-black/40 bg-gray-800 text-center text-white">
                  <img
                    className="h-full w-full rounded-xl object-cover shadow-xl shadow-black/40"
                    src="/assets/Duith-CW.jpg"
                    alt="Insurance"
                  />
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 h-full w-full rounded-xl bg-black/80 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <div className="flex min-h-full flex-col items-center justify-center">
                    <p className="text-2xl font-bold text-teal-400">
                      Tech Stack
                    </p>
                    <p className="text-base text-white mt-2">
                      React, Typescript, Bootstrap, Java, Spring Boot, Docker,
                      Kubernetes, Bash Scripting, Git, RESTful APIs, AWS
                    </p>
                    {/* <button className="mt-2 rounded-md bg-neutral-800 py-1 px-2 text-sm hover:bg-neutral-900">
                      Read More
                    </button> */}
                  </div>
                </div>
              </div>
            </div>

            {/* Flipping Card on the right */}
            <div className="group h-96 w-80 [perspective:1000px]">
              <div className="relative h-full  rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front Side */}
                <div className="absolute inset-0">
                  <div className="md:flex flex-col justify-center h-full rounded-xl object-cover shadow-xl shadow-black/40 bg-gray-800 text-center text-white">
                    <h1 className="text-3xl font-bold bg-teal-800">
                      Chirping Waves: Duith
                    </h1>
                  </div>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 h-full w-full rounded-xl bg-black/80 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <div className="md:flex min-h-full flex-col items-center justify-center">
                    <p className="text-lg font-bold text-teal-400">
                      As a Full Stack Developer,
                    </p>
                    <p className="text-base">
                      Collaborated with product owners to gather requirements
                      and implement features based on Figma designs. Developed
                      and optimized user-friendly front-end features using
                      React, TypeScript, Bootstrap, and CSS, ensuring high
                      performance and quality.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Flip card for Vehicle tracking system */}
          <div className="flex ml-[-60%] space-x-1 justify-center">
            <div className="group h-76 w-60 [perspective:1000px]">
              <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front Side */}

                <div className="md:flex justify-center h-full rounded-xl object-cover shadow-xl shadow-black/40 bg-gray-800 text-center text-white">
                  <img
                    className="h-full w-full rounded-xl object-cover shadow-xl shadow-black/40"
                    src="/assets/insurance.jpg"
                    alt="insurance"
                  />
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 h-full w-full rounded-xl bg-black/80 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <div className="md:flex min-h-full flex-col items-center justify-center">
                    <p className="text-2xl font-bold text-teal-400">
                      Tech Stack
                    </p>
                    <p className="text-base text-white mt-2">
                      React, Typescript, Bootstrap, Java, Spring Boot, Docker,
                      Kubernetes, Bash Scripting, Git, RESTful APIs, AWS
                    </p>
                    {/* <button className="mt-2 rounded-md bg-neutral-800 py-1 px-2 text-sm hover:bg-neutral-900">
                      Read More
                    </button> */}
                  </div>
                </div>
              </div>
            </div>

            {/* Flipping Card on the right */}
            <div className="group h-96 w-80 [perspective:1000px]">
              <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front Side */}
                <div className="absolute inset-0">
                  <div className="md:flex flex-col justify-center h-full rounded-xl object-cover shadow-xl shadow-black/40 bg-gray-800 text-center text-white">
                    <h1 className="text-3xl font-bold bg-teal-800">
                      TCS Project-1: Insurance Domain
                    </h1>
                  </div>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 h-full w-full rounded-xl bg-black/80 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <div className="md:flex min-h-full flex-col items-center justify-center">
                    <p className="text-lg font-bold text-teal-400">
                      As an Associate System Engineer,
                    </p>
                    <p className="text-base text-white">
                      I crafted and maintained web application using TypeScript,
                      and React. Developed RESTful web services using Java,
                      Spring Boot and integrated them to ensure cross-browser
                      compatibility. Additionally, I tested and debugged the
                      application and contributed to team documentation.
                    </p>
                    {/* <button className="mt-2 rounded-md bg-neutral-800 py-1 px-2 text-sm hover:bg-neutral-900">
                      Read More
                    </button> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Flip card for Project-2 */}
        <div className="flex flex-col space-y-12 ml-20">
          <div className="flex ml-[-40%] space-x-1 justify-center">
            <div className="group h-76 w-60 [perspective:1000px]">
              <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front Side */}

                <div className="md:flex justify-center h-full rounded-xl object-cover shadow-xl shadow-black/40 bg-gray-800 text-center text-white">
                  <img
                    className="h-full w-full rounded-xl object-cover shadow-xl shadow-black/40"
                    src="/assets/Telecom.jpg"
                    alt="Telecom"
                  />
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 h-full w-full rounded-xl bg-black/80 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <div className="md:flex min-h-full flex-col items-center justify-center">
                    <p className="text-2xl font-bold text-teal-400">
                      Tech Stack
                    </p>
                    <p className="text-base text-white mt-2">
                      React.ts, Bootstrap, Java, Spring Boot, Docker,
                      Kubernetes, Bash Scripting, Git, RESTful APIs, AWS
                    </p>
                    {/* <button className="mt-2 rounded-md bg-neutral-800 py-1 px-2 text-sm hover:bg-neutral-900">
                      Read More
                    </button> */}
                  </div>
                </div>
              </div>
            </div>

            {/* Flipping Card on the right */}
            <div className="group h-96 w-80 [perspective:1000px]">
              <div className="relative h-full  rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front Side */}
                <div className="absolute inset-0">
                  <div className="md:flex flex-col justify-center h-full rounded-xl object-cover shadow-xl shadow-black/40 bg-gray-800 text-center text-white">
                    <h1 className="text-3xl font-bold bg-teal-800">
                      TCS Project-2: Telecom Domain
                    </h1>
                  </div>
                </div>

                {/* Back Side */}
                <div className="md:flex min-h-full flex-col absolute inset-0 h-full w-full rounded-xl bg-black/80 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <div className="">
                    <p className="text-lg font-bold text-teal-400">
                      In my role as a System Engineer
                    </p>
                    <p className="text-base text-center w-full">
                      I built a responsive customer portal with React,
                      Bootstrap, and API integrations. I developed RESTful APIs
                      using Java and Spring Boot, optimized system performance,
                      and managed deployments through Docker, Kubernetes, and
                      Bash scripting for automation and efficient team
                      collaboration.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Flip card for Project-2 */}
          <div className="flex ml-[-40%] space-x-1">
            <div className="group h-76 w-60 [perspective:1000px]">
              <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front Side */}

                <div className="md:flex justify-center h-full rounded-xl object-cover shadow-xl shadow-black/40 bg-gray-800 text-center text-white">
                  <img
                    className="h-full w-full rounded-xl object-cover shadow-xl shadow-black/40"
                    src="/assets/Mold.jpg"
                    alt="Mold"
                  />
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 h-full w-full rounded-xl bg-black/80 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <div className="md:flex min-h-full flex-col items-center justify-center">
                    <p className="text-2xl font-bold text-teal-400">
                      Tech Stack
                    </p>
                    <p className="text-base text-white mt-2">
                      Java, Spring Boot MySQL Database Apache Kafka Raspberry Pi
                      4B DHT11 Sensor
                    </p>
                    {/* <button className="mt-2 rounded-md bg-neutral-800 py-1 px-2 text-sm hover:bg-neutral-900">
                      Read More
                    </button> */}
                  </div>
                </div>
              </div>
            </div>

            {/* Flipping Card on the right */}
            <div className="group h-96 w-80 [perspective:1000px]">
              <div className="relative h-full  rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front Side */}
                <div className="absolute inset-0">
                  <div className="md:flex flex-col justify-center h-full rounded-xl object-cover shadow-xl shadow-black/40 bg-gray-800 text-center text-white">
                    <h1 className="text-3xl font-bold bg-teal-800">
                      An IoT-based mold risk monitoring & Alerting system
                    </h1>
                  </div>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 h-full w-full rounded-xl bg-black/80 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <div className="md:flex min-h-full flex-col items-center justify-center">
                    <p className="text-lg font-bold text-teal-400">
                      An IoT-based mold risk monitoring system
                    </p>
                    <p className="text-base">
                      was developed, leveraging microservice to process
                      real-time sensor data. The software validates and stores
                      humidity data exceeding 60%, triggering automated email
                      alerts for proactive mold prevention. This approach
                      optimizes data handling and ensures a scalable solution
                      for efficient risk management.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex ml-[-2%] space-x-1 justify-center">
        <div className="group h-76 w-60 [perspective:1000px]">
          <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
            {/* Front Side */}

            <div className="md:flex justify-center h-full rounded-xl object-cover shadow-xl shadow-black/40 bg-gray-800 text-center text-white">
              <img
                className="h-full w-full rounded-xl object-cover shadow-xl shadow-black/40"
                src="/assets/Vehicle_Tracking_System.jpg"
                alt="Vehicle Tracking System"
              />
            </div>

            {/* Back Side */}
            <div className="absolute inset-0 h-full w-full rounded-xl bg-black/80 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <div className="md:flex min-h-full flex-col items-center justify-center">
                <p className="text-2xl font-bold text-teal-400">Tech Stack</p>
                <p className="text-base text-white mt-2">
                  PIC16F1824 Microcontroller, GPS, GSM
                </p>
                {/* <button className="mt-2 rounded-md bg-neutral-800 py-1 px-2 text-sm hover:bg-neutral-900">
                      Read More
                    </button> */}
              </div>
            </div>
          </div>
        </div>

        {/* Flipping Card on the right */}
        <div className="group h-96 w-80 [perspective:1000px]">
          <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
            {/* Front Side */}
            <div className="absolute inset-0">
              <div className="md:flex flex-col justify-center h-full rounded-xl object-cover shadow-xl shadow-black/40 bg-gray-800 text-center text-white">
                <h1 className="text-3xl font-bold bg-teal-800">
                  Advanced Vehicle Tracking System
                </h1>
              </div>
            </div>

            {/* Back Side */}
            <div className="absolute inset-0 h-full w-full rounded-xl bg-black/80 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <div className="md:flex min-h-full flex-col items-center justify-center">
                <p className="text-lg font-bold text-teal-400">
                  An advanced vehicle tracking system
                </p>
                <p className="text-base text-white">
                  enhances vehicle security using GPS and GSM technologies
                  controlled by a microcontroller. It gathers GPS data and sends
                  coordinates to a predefined mobile number via GSM upon
                  request. With 10-meter accuracy, it enables precise tracking
                  on Google Maps, improving safety for personal and business
                  use.
                </p>
                {/* <button className="mt-2 rounded-md bg-neutral-800 py-1 px-2 text-sm hover:bg-neutral-900">
                      Read More
                    </button> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
