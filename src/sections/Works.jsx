import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { Icon } from "@iconify/react";

import { projects } from "../constants";
const Works = () => {
  const text = `Featured projects that have been meticulously
crafted with passion to drive
results and impact.`;
  return (
    <section id="work" className="flex flex-col min-h-screen">
      <AnimatedHeaderSection
        text={text}
        subTitle={"Logic meets Aesthetics, Seamlessly"}
        title={"Works"}
        textColor={"text-black"}
        withScrollTrigger={true}
      />
      <div className="relative flex flex-col font-light">
        {projects.map((projects, index) => (
          <div
            key={projects.id}
            id="projects"
            className="relative flex flex-col gap-1 py-5 cursor-pointer group md:gap-0 "
          >
            <div className="flex justify-between px-10 text-black transtion-all duration-500   md:group-hover:px-12 md:group-hover:text-white">
              <h2 className="lg:text-[32px] text-[26px]">{projects.name}</h2>
              <Icon
                icon="akar-icons:arrow-up-right"
                className="md:size-6 size-5"
              />
            </div>
            {/* divider */}
            <div className="w-full h-0.5 bg-black/80">
              <div className="flex px-10 text-xs leading-loose uppercase transtion-all gap-x-5 duration-500 md:text-sm md:group-hover:px-12: ">
                {projects.frameworks.map((framework) => (
                  <p
                    key={framework.id}
                    className="text-black transtion-colors duration-500  md:group-hover:text-white"
                  >
                    {framework.name}
                  </p>
                ))}
              </div>
            </div>
            <div className="relative flex items-center justify-center px-10 mt-7 md:hidden h-[400px]">
              <img
                src={projects.bgImage}
                alt={`${projects.name}-bg-image`}
                className="object-cover w-full h-full rounded-md brightness-50"
              />
              <img
                src={projects.image}
                alt={`${projects.name}-image`}
                className="absolute bg-center px-14 rounded-md "
              />
            </div>
          </div>
        ))}

        {/* desktop floating image */}
        <div className="fixed -top-2/6 z-50 overflow-hidden border-8 border-black left-0 pointer-events-none w-[960px] md:block hidden ">
        <img src={projects[5]} alt="Preview" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
};

export default Works;
