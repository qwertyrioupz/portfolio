import { FaLocationArrow } from "react-icons/fa6";
import { Mail, Phone } from "lucide-react";

import { socialMedia } from "@/data";
import MagicButton from "./MagicButton";

const Footer = () => {
  return (
    <footer className="w-full pt-20 pb-10" id="contact">
      {/* background grid */}
      <div className="w-full absolute left-0 -bottom-72 min-h-96">
        <img
          src="/footer-grid.svg"
          alt="grid"
          className="w-full h-full opacity-50 "
        />
      </div>

      <div className="flex flex-col items-center">
        <h1 className="heading lg:max-w-[45vw]">
          Ready to take <span className="text-purple">your</span> digital
          presence to the next level?
        </h1>
        <p className="text-white-200 md:mt-10 my-5 text-center">
          Reach out to me today and let&apos;s discuss how I can help you
          achieve your goals.
        </p>
        <a href="mailto:qwertyrioup@gmail.com">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>
      </div>
      <div className="flex mt-16 md:flex-row flex-col justify-between items-center">
        <p className="md:text-base text-sm md:font-normal font-light">
          Copyright © 2026 Mohamed Majri
        </p>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="mailto:qwertyrioup@gmail.com"
            className="flex items-center gap-3 rounded-lg border border-black-300 bg-black-200 bg-opacity-75 px-4 py-3 text-sm text-white backdrop-blur-lg transition hover:border-purple"
          >
            <Mail className="h-5 w-5 text-purple" />

            <span className="whitespace-nowrap">qwertyrioup@gmail.com</span>
          </a>

          <a
            href="tel:+21621499191"
            className="flex items-center gap-3 rounded-lg border border-black-300 bg-black-200 bg-opacity-75 px-4 py-3 text-sm text-white backdrop-blur-lg transition hover:border-purple"
          >
            <Phone className="h-5 w-5 text-purple" />

            <span className="whitespace-nowrap">+216 21 499 191</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
