import React from "react";

interface ProductPageProps {
  params: {
    category: string;
    product: string;
  };
}

const ProductPage = ({ params }: ProductPageProps) => {
  const { category, product } = params;
  return (
    <div>
      Page of Product {product} from category {category}
    </div>
  );
};

export default ProductPage;
