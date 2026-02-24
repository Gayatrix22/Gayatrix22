import React from "react";

function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "Understanding the Future of AI",
      date: "Feb 10, 2026",
      description:
        "AI is transforming industries at lightning speed. Learn how companies are using advanced machine learning tools to optimize operations and create new opportunities.",
      image: "blog image.jpg",
      link: "https://news.microsoft.com/source/features/ai/whats-next-in-ai-7-trends-to-watch-in-2026"
    },
    {
      id: 2,
      title: "Top 10 Cybersecurity Tips",
      date: "Jan 28, 2026",
      description:
        "Cyber threats are rising. Here are the most important security practices you should follow to stay protected from hackers.",
      image: "cybersecurity.avif",
      link: "https://www.security.org/digital-safety/cyber-security-tips/" // ⭐ ADD YOUR LINK HERE
    },
    {
      id: 3,
      title: "Why Your Business Needs Cloud Computing",
      date: "Jan 12, 2026",
      description:
        "Cloud solutions provide scalability, cost savings, and flexibility. Discover how cloud computing can transform your workflow.",
      image: "business_benefits_of_cloud_blog.jpg",
      link: "https://rtechnology.in/articles/948/cloud-computing-why-your-business-needs-it" // ⭐ ADD YOUR LINK HERE
    },
  ];

  return (
    <>
      {/* ⭐ ANIMATIONS + HOVER CSS */}
      <style>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes floatCard {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
          100% { transform: translateY(0px); }
        }

        .blog-card {
          animation: fadeIn 0.8s ease-out;
        }

        .blog-card:hover {
          animation: floatCard 3s ease-in-out infinite;
        }

        .blog-img {
          transition: transform 0.4s ease;
        }

        .blog-img:hover {
          transform: scale(1.07);
        }

        .read-btn {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .read-btn:hover {
          transform: scale(1.05);
          box-shadow: 0px 4px 12px rgba(0,0,0,0.2);
        }
      `}</style>

      <div
        style={{
          padding: "20px",
          background: "#fdfbf7",
          minHeight: "100vh",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {/* PAGE TITLE */}
        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
            fontSize: "36px",
            color: "#333",
            animation: "fadeIn 0.8s ease-out",
          }}
        >
          Latest Blog Posts
        </h1>

        {/* BLOG GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "25px",
            padding: "10px",
          }}
        >
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="blog-card"
              style={{
                background: "white",
                borderRadius: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                overflow: "hidden",
                transition: "transform 0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.03)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <img
                src={post.image}
                alt={post.title}
                className="blog-img"
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
              />

              <div style={{ padding: "20px" }}>
                <h2 style={{ margin: "0 0 10px", fontSize: "22px" }}>
                  {post.title}
                </h2>
                <p
                  style={{
                    color: "gray",
                    fontSize: "14px",
                    marginBottom: "15px",
                  }}
                >
                  {post.date}
                </p>
                <p style={{ fontSize: "16px", lineHeight: "1.5" }}>
                  {post.description}
                </p>

                {/* ⭐ READ MORE BUTTON WITH LINK */}
                <a href={post.link} target="_blank" rel="noopener noreferrer">
                  <button
                    className="read-btn"
                    style={{
                      marginTop: "15px",
                      background: "#1b1b1b",
                      color: "white",
                      padding: "10px 20px",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      width: "100%",
                      fontSize: "15px",
                      transition: "0.3s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#333")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "#1b1b1b")
                    }
                  >
                    Read More
                  </button>
                </a>

              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Blog;
