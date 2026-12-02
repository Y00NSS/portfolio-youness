"use client";

import { Button } from "@/components/ui/button";

interface NavLink {
  title: string;
  id: string;
}

interface Props {
  link: NavLink;
  className?: "link" | "default" | "destructive";
}

export default function ScrollLink({ link, className = "link" }: Props) {
  function scrollToSection() {
    document.getElementById(link.id)?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <div>
      <Button
        type="button"
        variant={className}
        onClick={scrollToSection}
        className="text-foreground transition-colors duration-200 hover:text-[#F28C45] focus-visible:text-[#F28C45]"
      >
        {link.title}
      </Button>
    </div>
  );
}