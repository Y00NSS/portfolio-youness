"use client";

import Container from "@/components/Container";
import ScrollLink from "@/app/components/ScrollLink";
import { ModeToggle } from "@/components/Toggle";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PaperPlaneIcon } from "@radix-ui/react-icons";

const links = [
  { title: "Home", id: "home" },
  { title: "About me", id: "about" },
  { title: "Projects", id: "projects" },
  { title: "Activities", id: "activities" },
  { title: "Certifications", id: "Certifications" },
];

export default function Navbar() {
  function scrollToContact() {
    document.getElementById("hire_me")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <div>
      <Container>
        <div className="mx-5 my-3 flex animate-fade-down items-center justify-between xl:mx-0">
          <Avatar className="shadow-xl shadow-primary/50 transition-shadow duration-500 hover:shadow-primary">
            <AvatarImage src="/favicon.ico" alt="Youness" />
            <AvatarFallback>YE</AvatarFallback>
          </Avatar>

          <div className="-ml-12 hidden gap-5 md:flex">
            {links.map((link) => (
              <ScrollLink key={link.id} link={link} />
            ))}
          </div>

          <Button
            type="button"
            variant="default"
            onClick={scrollToContact}
            className="flex items-center justify-center gap-2 shadow-xl shadow-primary/50 transition-colors duration-200 hover:!bg-[#F28C45] hover:!text-[#081225] focus-visible:!bg-[#F28C45] focus-visible:!text-[#081225] lg:-ml-[12rem]"
          >
            <PaperPlaneIcon aria-hidden="true" />
            Contact me
          </Button>

          <ModeToggle />
        </div>
      </Container>
    </div>
  );
}