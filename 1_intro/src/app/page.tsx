import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1> Home Page</h1>
      {/* About Page */}
      <Link href="/about" className="text-blue-500 underline">
        Go to About Page
      </Link>
      {/* Posts Page */}
      <Link href="/posts" className="text-blue-500 underline">
        Go to Posts Page
      </Link>
      {/* Query Strings*/}
      <Link
        href="/query?name=Johsn&age=30s"
        className="text-blue-500 underline"
      >
        Go to Query Page
      </Link>
      {/* Nested Routes */}
      <Link href="/products/categories" className="text-blue-500 underline">
        Go to Nested Page
      </Link>
    </div>
  );
}
