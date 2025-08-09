"use client";
import { useSearchParams } from "next/navigation";
import React from "react";

const QueryPage = () => {
  const useParams = useSearchParams();
  const name = useParams.get("name");
  const age = useParams.get("age");
  return (
    <div>
      QueryPage {name} {age}
    </div>
  );
};

export default QueryPage;
