"use client";

import { useState, type FormEvent } from "react";
import { PaperPlaneIcon, ReloadIcon } from "@radix-ui/react-icons";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import me from "@/change_data/hero_section.json";

const fieldClassName =
  "rounded-lg border-white/20 bg-[#050B18] text-white placeholder:text-slate-400 focus-visible:ring-[#F28C45]";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [interested, setInterested] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitted) return;

    setSubmitted(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "3bf2af96-5b72-4a62-b965-97024adbd2c9",
          subject: "Nouveau message depuis mon portfolio",
          from_name: "Portfolio Youness",
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          interested,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error("Impossible d’envoyer le message. Réessayez.");
        return;
      }

      toast.success(`Merci ${name.trim()}, votre message a été envoyé.`);
      setName("");
      setEmail("");
      setMessage("");
      setInterested("");
    } catch {
      toast.error("Impossible d’envoyer le message. Réessayez.");
    } finally {
      setSubmitted(false);
    }
  }

  return (
    <section aria-labelledby="contact-heading" className="px-6 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <h2
          id="contact-heading"
          className="section-heading-accent mb-8 text-2xl font-bold sm:text-4xl"
        >
          Contact
        </h2>

        <div className="grid gap-8 rounded-2xl border border-white/15 bg-[#081225] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <h3 className="max-w-md text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Let’s build something{" "}
              <span className="text-[#F28C45]">together.</span>
            </h3>

            <p className="mt-4 max-w-md leading-relaxed text-slate-300">
              Have a project in mind? Tell me what you’re working on.
            </p>

            <fieldset className="mt-8 min-w-0">
              <legend id="contact-interest-heading" className="mb-3 text-sm font-semibold">
                What are you interested in?
              </legend>

              <RadioGroup
                value={interested}
                onValueChange={setInterested}
                aria-labelledby="contact-interest-heading"
                className="flex flex-wrap gap-2"
              >
                {me.i_will_do.map((item, index) => {
                  const id = `contact-interest-${index}`;

                  return (
                    <div key={item}>
                      <RadioGroupItem value={item} id={id} className="peer sr-only" />
                      <Label
                        htmlFor={id}
                        className="block cursor-pointer rounded-full border border-white/20 px-3 py-2 text-sm text-slate-200 transition-colors hover:border-[#F28C45] peer-data-[state=checked]:border-[#F28C45] peer-data-[state=checked]:bg-[#F28C45] peer-data-[state=checked]:text-[#081225] peer-focus-visible:ring-2 peer-focus-visible:ring-[#F28C45]"
                      >
                        {item}
                      </Label>
                    </div>
                  );
                })}
              </RadioGroup>
            </fieldset>
          </div>

          <form onSubmit={handleSubmit} className="grid min-w-0 content-start gap-4">
            <div className="grid gap-2">
              <Label htmlFor="contact-name">Name</Label>
              <Input
                id="contact-name"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                className={`h-11 ${fieldClassName}`}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className={`h-11 ${fieldClassName}`}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about your project"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
                className={`min-h-32 resize-y ${fieldClassName}`}
              />
            </div>

            <Button
              type="submit"
              disabled={submitted}
              className="h-11 w-full gap-2 rounded-lg bg-[#F28C45] font-semibold text-[#081225] hover:bg-[#FFAA72] focus-visible:ring-[#F28C45]"
            >
              {submitted ? (
                <ReloadIcon aria-hidden="true" className="animate-spin" />
              ) : (
                <PaperPlaneIcon aria-hidden="true" />
              )}
              {submitted ? "Sending…" : "Send message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}