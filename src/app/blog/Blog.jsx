// Blog.jsx
import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import "./Blog.css";
import "../common_css/Common.css";

const posts = [
  {
    id: 1,
    title: "Heading Text",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aenean commodo ligula eget dolor. Aenean massa.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=60",
  },
  {
    id: 2,
    title: "Small Post One",
    excerpt:
      "Short snippet about this post. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.",
    image:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 3,
    title: "Small Post Two",
    excerpt:
      "A tiny preview of the post content. Nullam dictum felis eu pede mollis pretium.",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 4,
    title: "Small Post Three",
    excerpt:
      "Another short preview to demonstrate the list. Curabitur ullamcorper ultricies nisi.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=60",
  },
];

export default function Blog() {
  // const navigate = useNavigate(); // ✅ Initialize navigate function

  const featured = posts[0];
  const rightPosts = posts.slice(1, 4);

  // ✅ Navigation function
  const goToPost = (postId) => {
    // navigate(`/blog/${postId}`);
    window.location.href = `/blog/${postId}`;
  };

  return (
    <section className="blog-container">
      <h2 className="blog-title">Blog</h2>

      <div className="blog-grid">
        {/* LEFT: single static featured card */}
        <div
          className="featured-card"
          onClick={() => goToPost(featured.id)}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") goToPost(featured.id);
          }}
        >
          <div className="featured-image-wrap">
            <img
              src={featured.image}
              alt={featured.title}
              className="featured-image"
            />
          </div>

          <div className="featured-body">
            <h3 className="featured-heading">{featured.title}</h3>
            <p className="featured-excerpt">{featured.excerpt}</p>
          </div>
        </div>

        {/* RIGHT: 3 smaller clickable blogs */}
        <aside className="side-list" aria-label="Other posts">
          {rightPosts.map((post) => (
            <article
              key={post.id}
              className="small-card"
              onClick={() => goToPost(post.id)}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") goToPost(post.id);
              }}
            >
              <div className="small-thumb">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="small-body">
                <h4 className="small-heading">{post.title}</h4>
                <p className="small-excerpt">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </aside>
      </div>
    </section>
  );
}
