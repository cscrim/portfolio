import headshotImg from "@/assets/images/profilePic.png";
import Image from "next/image";
import ArrowDown from "@/assets/icons/arrow-down.svg";
import MagicButton from "@/components/MagicButton";
import githubLogo from "@/assets/icons/github-logo.png";
import leetcodeLogo from "@/assets/icons/lclogo.png";
import linkedinlogo from "@/assets/icons/linkedinlogo.png";
import resumelogo from "@/assets/icons/resumelogo.png";


import CardHeader from "@/components/CardHeader";
import Card from "@/components/Card";
import ToolboxItems from "@/components/ToolboxItems";
import {toolbox} from "@/data";

export const HeroSection = () => {
  return (
    <div className="py-32 md:py-48 lg:py-40 relative z-2">
      <div className="container">
        <div className="flex flex-col items-center animate-fade">
          <Image
            src={headshotImg}
            alt="Courtney Scrimshaw headshot"
            className="rounded-full"
            width={125}
            height={125}
            objectFit="cover"
          />
          <div className="bg-gray-950 border border-gray-800 mt-6 px-4 py-1.5 inline-flex items-center gap-3 rounded-full">
            <div className="bg-green-500 size-2.5 rounded-full relative">
              <div className="bg-green-500 absolute inset-0 rounded-full animate-pingLarge"></div>
            </div>
            <div className="text-small font-medium">
              Sr. Program Manager @ SurveyMonkey
            </div>
          </div>

          <div className="max-w-lg mx-auto">
            <h1 className="text-3xl md:text-5xl text-center mt-10 mb-6 tracking-wide font-bold">
              Hi, I'm Courtney!
            </h1>
            <p className="mt-4 mb-6 text-center text-white/80 md:text-lg">
              I have 8+ years of experience across customer success, gtm operations, 
              revenue strategy, and program management. I specialize in translating complex
              business challenges into scalable, data-driven solutions, with experience
              spanning process automation, business intelligence, financial forecasting,
              and systems development. Outside of my work I enjoy exploring software development, 
              experimenting with new technologies, and building projects like this one to 
              put my skills into practice. 
            </p>
          </div>

          {/* Static Buttons for GitHub, LeetCode, and Resume */}
          <div className="flex flex-col md:flex-row justify-center items-center mt-8 gap-4">
            <a
              href="https://www.linkedin.com/in/courtneyscrimshaw/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black bg-[#7be5b8] border border-black px-6 py-3 rounded-full inline-flex items-center gap-3 hover:bg-[#52d19d] transition-all"
            >
              <Image
                src={linkedinlogo}
                alt="LinkedIn Logo"
                width={24}
                height={24}
              />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://github.com/cscrim"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black bg-[#7be5b8] border border-black px-6 py-3 rounded-full inline-flex items-center gap-3 hover:bg-[#52d19d] transition-all"
            >
              <Image
                src={githubLogo}
                alt="GitHub Icon"
                width={24}
                height={24}
              />
              <span>GitHub</span>
            </a>

            <a
              href="https://leetcode.com/u/cscrim/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black bg-[#7be5b8] border border-black px-6 py-3 rounded-full inline-flex items-center gap-3 hover:bg-[#52d19d] transition-all"
            >
              <Image
                src={leetcodeLogo}
                alt="LeetCode Icon"
                width={24}
                height={24}
              />
              <span>LeetCode</span>
            </a>

            <a
              href="https://cscrim.github.io/virtual_resume/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black bg-[#7be5b8] border border-black px-6 py-3 rounded-full inline-flex items-center gap-3 hover:bg-[#52d19d] transition-all"
            >
              <Image
                src={resumelogo}
                alt="Resume Icon"
                width={24}
                height={24}
              />
              <span>Resume</span>
            </a>
          </div>

          {/* THIS IS WHERE WE WANT THE TOOLBOX */}

         {/* <div className="mt-20 flex flex-col gap-8">
         
            <div className="grid grid-cols-1 gap-8 md:grid-cols-5 lg:grid-cols-3">
              <Card className="h-[320px] md:col-span-3 lg:col-span-2">
             
                <CardHeader
                  title="My Toolbox"
                  description="Discover the tools & technologies behind my creations"
                />
                <ToolboxItems
                  items={toolbox}
                  itemsWrapperClassName="animate-moveLeft [animation-duration:40s]"
                />
                <ToolboxItems
                  items={toolbox}
                  className="mt-6"
                  itemsWrapperClassName="animate-moveRight [animation-duration:28s]"
                />
              </Card>
            </div>
          </div> */}

          {/* THIS IS THE END OF THE TOOLBOX */}

          <div className="flex flex-col md:flex-row justify-center items-center mt-8 gap-4">
            <a href="#projects">
              <MagicButton
                title="See my projects"
                icon={<ArrowDown className="size-4" />}
                position="right"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
