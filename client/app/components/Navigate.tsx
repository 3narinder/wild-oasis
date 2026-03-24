import Link from "next/link";
import React from "react";

const Navigate = () => {
  return (
    <ul className="flex items-center gap-6 text-sm font-semibold text-gray-700">
      <li className="cursor-pointer hover:scale-105 ease-in-out transition-all">
        <Link href="/">Home</Link>
      </li>
      <li className="cursor-pointer hover:scale-105 ease-in-out transition-all">
        <Link href="/about">About</Link>
      </li>
      <li className="cursor-pointer hover:scale-105 ease-in-out transition-all">
        <Link href="/cabins">Cabins</Link>
      </li>
      <li className="cursor-pointer hover:scale-105 ease-in-out transition-all">
        <Link href="/account">Account</Link>
      </li>
    </ul>
  );
};

export default Navigate;
