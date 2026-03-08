"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { ChevronDown, LayoutDashboard, LogOut, Plug } from "lucide-react";

type UserMenuProps = {
  name: string;
  email: string;
  image: string | null;
};

export function UserMenu({ name, email, image }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const initials = name ? name.charAt(0).toUpperCase() : "U";

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full border border-[#1E1E21] bg-[#111113] px-2 py-1.5 text-sm text-[#E4E4E7] transition-all hover:border-[#2E2E32] hover:bg-[#16161A]"
        aria-label="User menu"
        aria-expanded={open}
      >
        {image ? (
          <Image
            src={image}
            alt={name}
            width={24}
            height={24}
            className="rounded-full"
          />
        ) : (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#27272A] text-xs font-semibold text-[#A1A1AA]">
            {initials}
          </div>
        )}
        <span className="hidden max-w-[100px] truncate text-xs font-medium sm:block">{name}</span>
        <ChevronDown
          size={13}
          className={`text-[#52525B] transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-60 rounded-xl border border-[#1E1E21] bg-[#0E0E10] p-1 shadow-2xl shadow-black/70 ring-1 ring-white/5">
          <div className="flex items-center gap-3 px-3 py-2.5">
            {image ? (
              <Image
                src={image}
                alt={name}
                width={32}
                height={32}
                className="rounded-full"
              />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#27272A] text-sm font-semibold text-[#A1A1AA]">
                {initials}
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[#F4F4F5]">{name}</p>
              <p className="truncate text-xs text-[#52525B]">{email}</p>
            </div>
          </div>
          <div className="mx-1 my-1 h-px bg-[#1E1E21]" />
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#A1A1AA] transition-colors hover:bg-[#161618] hover:text-[#F4F4F5]"
            onClick={() => setOpen(false)}
          >
            <LayoutDashboard size={14} />
            Dashboard
          </Link>
          <Link
            href="/connect"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#A1A1AA] transition-colors hover:bg-[#161618] hover:text-[#F4F4F5]"
            onClick={() => setOpen(false)}
          >
            <Plug size={14} />
            Connect Extension
          </Link>
          <div className="mx-1 my-1 h-px bg-[#1E1E21]" />
          <button
            onClick={() => {
              setOpen(false);
              void signOut({ callbackUrl: "/" });
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#A1A1AA] transition-colors hover:bg-[#161618] hover:text-[#F4F4F5]"
          >
            <LogOut size={14} />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
