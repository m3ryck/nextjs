import Link from "next/link";

interface CategoryPageProps {
  params: {
    category: string;
  };
}

const CategoryPage = ({ params }: CategoryPageProps) => {
  const category = params.category;

  return (
    <>
      <h1>CategoryPage {category}</h1>
      <Link
        href={"/products/categories/clothes/tech_t_shirt"}
        className="text-blue-500 underline"
      >
        Tech T Shirt
      </Link>
    </>
  );
};

export default CategoryPage;
