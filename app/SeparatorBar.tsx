import React from "react";
import Container from "@/components/Container";
import FrameworkIcons from "@/app/components/FrameworkIcons";

type Skills = {
  [key: string]: boolean;
};

const SeparatorBar = ({ data }: { data: HeroSection }) => {
  return (
    <div className="relative left-[50%] right-[50%] ml-[-50vw] mr-[-50vw] w-[100vw] bg-background px-5 py-3 sm:px-10">
      <Container>
        <div className="flex animate-fade-down flex-col justify-between gap-3 md:flex-row">
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-12">
            <div className="grid grid-cols-4 gap-3 sm:flex">
              <p className="text-5xl font-bold">{data.experience_years}</p>
              <div className="ml-3 w-32 border-l pl-3 uppercase text-muted-foreground sm:ml-0">
                Technical Experiences
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 sm:flex">
              <p className="text-5xl font-bold">
                {data.projects_completed_count}
              </p>
              <div className="ml-3 w-32 border-l pl-3 uppercase text-muted-foreground sm:ml-0">
                Projects
                <br />
                Completed
              </div>
            </div>
          </div>

          <div className="mr-5 flex flex-wrap items-start gap-3">
            <FrameworkIcons skills={data.skills as Skills} size={6} />

            <a
              href="#skills"
              aria-label="View all skills"
              title="View all skills"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted text-xl font-bold leading-none text-muted-foreground shadow-lg transition-all hover:scale-110 hover:text-[#F28C45] hover:shadow-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C45] sm:h-12 sm:w-12"
            >
              <span aria-hidden="true">•••</span>
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default SeparatorBar;