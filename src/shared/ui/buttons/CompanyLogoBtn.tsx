"use client";

import Image from "next/image";
import Link from "next/link";

interface ICompanyLogoBtnProps {
  className?: string;
  isBgDark?: boolean; // if true → show white version
}

export const CompanyLogoBtn = ({
  className = "",
  isBgDark = false,
}: ICompanyLogoBtnProps) => {
  return (
    <Link
      href="/"
      aria-label="Zayvora home"
      className={`inline-flex items-center gap-2 text-2xl ${className}`}
    >
      <Image
        src="/logos/website/zayvora-logo.png"
        alt="Zayvora logo"
        width={40}
        height={40}
        priority
        className="h-8 w-8 shrink-0 rounded-lg object-contain sm:h-10 sm:w-10"
      />
      <p
        className={`${
          isBgDark
            ? "text-zinc-50"
            : "bg-linear-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent"
        } [font-size:inherit]`}
      >
        Zayvora
      </p>
    </Link>
  );
};
