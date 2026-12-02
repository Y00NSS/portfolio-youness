import React from "react";
import Container from "@/components/Container";
import FrameworkIcons from "@/app/components/FrameworkIcons";

type Skills = Record<string, boolean>;

const MySkills = ({ data }: { data: HeroSection }) => {
  const skills: Skills = {
    ...(data.skills as Skills),
    OPENCV: true,
    JETSON_NANO: true,
    HUGGING_FACE: true,
    LEROBOT: true,
    PSIM: true,
    VSCODE: true,
  };

  return (
    <div id="skills">
      <div className="relative left-[50%] right-[50%] ml-[-50vw] mr-[-50vw] w-[100vw] bg-background p-5 sm:p-10">
        <Container>
          <div className="flex animate-fade-up items-end justify-end">
            <div className="flex flex-col gap-3">
              <h2 className="section-heading-accent text-2xl font-semibold tracking-tighter sm:text-3xl">
                Skills
              </h2>

              <p className="text-muted-foreground">
                Technologies with which I have recently worked
              </p>

              <div className="flex flex-wrap gap-3 sm:w-[23rem]">
                <FrameworkIcons skills={skills} size={100} />
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default MySkills;