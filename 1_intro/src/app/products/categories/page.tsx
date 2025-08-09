import Link from "next/link";
import React from "react";

const CategoriesPage = () => {
  return (
    <>
      <h1>Categories Page</h1>
      <Link
        href="/products/categories/clothes"
        className="text-blue-500 underline"
      >
        Clothes
      </Link>
    </>
  );
};

export default CategoriesPage;
