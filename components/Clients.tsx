"use client";

import React from "react";

import { companies, techStack } from "@/data";
import { InfiniteMovingCards } from "./ui/InfiniteCards";

const Clients = () => {
  return (
    <section id="technologies" className="py-20">
      <h1 className="heading">
        Technologies behind
        <span className="text-purple"> my projects</span>
      </h1>

      <p className="mx-auto mt-5 max-w-3xl text-center text-sm leading-7 text-white-100 md:text-lg">
        The tools I use to build web platforms, search systems, infrastructure,
        mobile applications, and games.
      </p>

      <div className="flex flex-col items-center max-lg:mt-10">
        <div className="relative flex h-[20rem] items-center justify-center overflow-hidden rounded-md antialiased md:h-[24rem]">
          <InfiniteMovingCards
            items={techStack}
            direction="right"
            speed="slow"
          />
        </div>

        {/* Keep existing companies */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:gap-16">
          {companies.map((company) => (
            <div
              key={company.id}
              className="flex max-w-32 items-center gap-2 md:max-w-60"
            >
              <img
                src={company.img}
                alt={`${company.name} logo`}
                className="w-5 object-contain md:w-10"
              />

              <img
                src={company.nameImg}
                alt={company.name}
                width={company.id === 4 || company.id === 5 ? 100 : 150}
                className="w-20 object-contain md:w-24"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
