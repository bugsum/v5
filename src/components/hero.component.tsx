import { Code, Database, Globe, Palette, Server, Terminal } from "lucide-react";
import Image from "next/image";
import { Marquee } from "./marquee.component";

const skills = [
  {
    icon: <Code />,
    title: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
  },
  {
    icon: <Server />,
    title: "Backend",
    items: ["Node.js", "Express", "Python", "Java"],
  },
  {
    icon: <Database />,
    title: "Database",
    items: ["MongoDB", "MySQL", "MariaDB"],
  },
  {
    icon: <Terminal />,
    title: "Languages",
    items: ["JavaScript", "Python", "Java", "C++"],
  },
  { icon: <Globe />, title: "Tools", items: ["Git", "Docker", "AWS", "Linux"] },
  { icon: <Palette />, title: "Design", items: ["Figma", "Adobe XD", "UI/UX"] },
];

export default function Hero() {
  return (
    <section className="min-h-screen w-full">
      <div className="container mx-auto flex h-full min-h-screen flex-col items-center justify-center p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 items-center justify-center gap-8 md:grid-cols-2 lg:gap-12">
          {/* Left: avatar, name, description, CTAs */}
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
            <div className="relative mb-4 h-40 w-40 md:h-48 md:w-48 lg:h-56 lg:w-56">
              <Image
                src="/samarth.jpg"
                alt="Samarth Sharma Profile Picture"
                fill
                className="border-primary rounded-full border-4 object-cover"
              />
            </div>

            <h1 className="text-foreground mb-2 text-4xl leading-tight font-bold md:text-6xl lg:text-7xl">
              Samarth Sharma
            </h1>

            <p className="text-primary mb-6 text-lg md:text-2xl lg:text-3xl">
              Full Stack Developer
            </p>

            <p className="text-foreground/80 mb-8 max-w-xl text-base md:text-lg lg:text-xl">
              Passionate about creating intuitive and engaging user experiences
              through simple, elegant design solutions.
            </p>

            <div className="flex w-full flex-col gap-4 md:flex-row md:gap-4">
              <button className="bg-primary text-primary-foreground w-full rounded-2xl px-6 py-3 text-base font-bold shadow-md hover:shadow-lg md:w-auto md:px-8 md:py-4 md:text-lg">
                Explore My Work
              </button>

              <button className="bg-secondary text-secondary-foreground w-full rounded-2xl px-6 py-3 text-base font-bold shadow-md hover:shadow-lg md:w-auto md:px-8 md:py-4 md:text-lg">
                Contact Me
              </button>
            </div>
          </div>

          {/* Right: skills */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="border-card bg-card hover:border-card/40 rounded-xl border p-6 backdrop-blur-lg transition-all duration-300"
              >
                <div className="text-card-foreground mb-4">{skill.icon}</div>
                <h3 className="mb-4 text-lg font-semibold md:text-xl">
                  {skill.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <Marquee>
                    {skill.items.map((item, i) => (
                      <span
                        key={i}
                        className="bg-accent text-accent-foreground rounded-full px-3 py-1 text-xs md:text-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </Marquee>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
