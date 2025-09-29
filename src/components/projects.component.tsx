"use client";

import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "Project Alpha",
    description: "A mobile app for fitness enthusiasts.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBVZNpD1h-KeeNhAJCBEjDVlonNEX_iIxXdSiRurzHfVZFUmpT3y4XeW56TJQJokdOQMHJa4qoon63X4WZuK8XtPdUJid3ubiB1T-jWj9MxoApVmIUZ-nmI6Y_XtwQjrQTRDJ9kt_g8r9hl6QaHIUr1hvsuLjlK90nr4Rmut13-UwMQjxZjgrL2Atwv05GEZ1OMvjDNtcrsE22Gey9Mt1u9y2B6mDRAZr_cNUuppzOn9RpkEw_OFIGj6seOuBRDqTI1pVlL30UnMZY",
    tags: ["Mobile App", "Fitness"],
    href: "#",
  },
  {
    title: "Project Beta",
    description: "A web platform for online learning.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBKRxJHz9eSfmyAXT0D_QfJRVLShp-ICYmFjKr0yFbEv-oM5v0LfjADGICtouHp0B8sOmpiu_iLAdZiHeAN12uuteSgzWTJeOXKZ9CcyzINF9Q8koMFGMnGamIjrze4XUneBa1edPBLR2ojiXeusV2XKwBVrwv3EMhnSSH7q_D1EyEehKX1_1bPWoOP3XqrU3aRmybqOHz639ymznbtIcyTHxA3Cj7S5NslntokNuzEu44cSlupmEqmm_ocpq-kh1vURun4MY1l0rs",
    tags: ["Web Platform", "E-Learning"],
    href: "#",
  },
  {
    title: "Project Gamma",
    description: "An e-commerce site for handcrafted goods.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCdOnr3eIfiHy6KmCCrZL_88mDCApzzDrjE6qcvzz_hjuqny5hU1g8A5GKRTVEAZiVpgvT9VI5KozK731ODApuSKKJ6nmnZw0UvjgEcsJ05lnfCTKKR5OowQqGnjkcTsj1PuagPTaouxfe-fdi_YbSJB_EqQzQMgRK58vLbw38wW-bFxi1asHX_AqLD0i_QM2cweldpvApcsb5NCjDZ__mLy7CehSkEdrXHURz0JU-KVgBecKqnE9uMAK_TbtoAG-0fS6FITGUuqC0",
    tags: ["E-commerce", "Handcrafted"],
    href: "#",
  },
];

export default function Projects() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Featured Projects
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600 dark:text-gray-400">
            A curated selection of my work.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card relative flex flex-col overflow-hidden rounded-2xl shadow-md transition-all hover:shadow-xl"
            >
              {/* Project Image */}
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Project Content */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  <Link
                    href={project.href}
                    className="text-2xl focus:outline-none"
                  >
                    {/* <span
                      aria-hidden="true"
                      className="absolute inset-0"
                    ></span> */}
                    {project.title}
                  </Link>
                </h3>
                <p className="text-md mt-2 text-gray-600 dark:text-gray-400">
                  {project.description}
                </p>
                <div className="mt-4 flex items-center gap-x-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="flex items-center gap-x-2">
                      {tag}
                      {i < project.tags.length - 1 && (
                        <span className="text-gray-300 dark:text-gray-600">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="#"
            className="bg-primary hover:bg-primary/80 focus-visible:outline-primary inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            View All Projects
            <span className="material-symbols-outlined text-base">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
