import React from 'react';
import Container from "@/components/Container";
import me from "@/change_data/hero_section.json";

const AboutMe = () => {
    return (
        <div id="about">
            <div
                className="p-5 border-t  bg-background sm:p-10 w-[100vw] relative left-[50%] right-[50%] ml-[-50vw] mr-[-50vw]">
                <Container>
                    <div className="flex flex-col gap-2 sm:gap-4 ">
                       <h2 className="flex items-center gap-3 animate-fade-left text-2xl font-semibold tracking-tight sm:text-3xl">
  <span aria-hidden="true" className="h-0.5 w-8 shrink-0 bg-[#F28C45]" />
  About me
</h2>
                        <p className="text-muted-foreground sm:w-[47%] sm:leading-8 animate-fade-left">
                            {me.about_me}
                        </p>
                
                    </div>
                </Container>
            </div>
        </div>

    );
};

export default AboutMe;
