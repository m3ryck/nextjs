import Link from "next/link";
import React from "react";

const PostsPage = () => {
  const posts = [
    { id: 1, title: "First Post", content: "This is the first post." },
    { id: 2, title: "Second Post", content: "This is the second post." },
    { id: 3, title: "Third Post", content: "This is the third post." },
  ];
  return (
    <>
      <h1>Posts Pages</h1>
      <ul>
        {posts.map(({ id, title }) => (
          <li key={id}>
            <Link href={`/posts/${id}`} className="text-blue-500 underline">
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default PostsPage;
