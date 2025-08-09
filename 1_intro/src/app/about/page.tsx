import Link from "next/link";
import React from "react";

const AboutPage = () => {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1> About Page</h1>
      <Link href="/" className="text-blue-500 underline">
        Go to Home Page
      </Link>
    </div>
  );
};

export default AboutPage;
