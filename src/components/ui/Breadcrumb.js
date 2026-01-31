"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb({ items }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="w-full bg-[#0B0D10]"
    >
      <div className="max-w-7xl mx-auto px-6 py-6">
        <ol className="flex items-center flex-wrap gap-2 text-sm font-manrope text-[#7C818A]">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li key={index} className="flex items-center gap-2">
                {index !== 0 && (
                  <ChevronRight size={14} className="opacity-50" />
                )}

                {isLast ? (
                  <span className="text-[#F6F1E8] font-medium">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-[#C8A96A] transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
