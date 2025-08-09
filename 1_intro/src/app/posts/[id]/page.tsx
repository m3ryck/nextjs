import React from "react";

const PostPage = ({ params }: any) => {
  const { id } = params;
  return <div>PostPage {id}</div>;
};

export default PostPage;
