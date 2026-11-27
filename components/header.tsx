"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ReactNode, useState } from "react";
import Link from "next/link";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  return (
    <nav className="w-full px-8 py-6 flex items-center justify-between border-b border-blue-900/30 bg-[#060B19]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-12">
        <Link href="/" className="text-5xl font-bold text-blue-500">
          Zer<span className="text-blue-300">brg</span>
        </Link>
        <div className="hidden md:flex gap-6 text-2xl font-medium text-gray-300">
          <Link href="/games" className="hover:text-white transition-colors">
            Games
          </Link>
          <Link
            href="/server-hosting"
            className="hover:text-white transition-colors"
          >
            Server Hosting
          </Link>
          <Link href="/support" className="hover:text-white transition-colors">
            Support
          </Link>
        </div>
      </div>
      <div className="flex items-center gap-4 text-2xl font-medium">
        <Link
          href="/login"
          className="text-gray-300 hover:text-white transition-colors"
        >
          Login
        </Link>
        <Link
          href="/signup"
          className="bg-transparent border border-blue-600 px-4 py-2 rounded text-blue-400 hover:bg-blue-600 hover:text-white transition-colors"
        >
          Sign up
        </Link>
      </div>
    </nav>
  );
};
export default Header;
