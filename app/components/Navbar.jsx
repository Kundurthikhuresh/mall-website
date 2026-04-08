"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-purple-700 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">MallShop</h1>

        <div className="space-x-6">
          <Link href="/" className="hover:text-yellow-300">Home</Link>
          <Link href="/clothes" className="hover:text-yellow-300">Clothes</Link>
          <Link href="/shoes" className="hover:text-yellow-300">Shoes</Link>
          <Link href="/mobiles" className="hover:text-yellow-300">Mobiles</Link>
          <Link href="/register" className="hover:text-yellow-300">Register</Link>
          <Link href="/login" className="hover:text-yellow-300">Login</Link>
        </div>
      </div>
    </nav>
  );
}