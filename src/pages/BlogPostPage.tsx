import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { getBlogPost, BLOG_POSTS } from "@/hm/blog-data";
import { waLink } from "@/hm/precios-config";

const WA_MSG = "Hola, leí uno de sus artículos y me interesa un sitio web para mi negocio. ¿Cuándo podemos hablar?";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPost(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div
        style={{
          minHeight: "60vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "4rem 1rem",
          color: "#fff",
        }}
      >
        <h2>Artículo no encontrado</h2>
        <Link to="/" style={{ color: "var(--color-terracota)", marginTop: "1rem" }}>
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div style={{ background: "#0a0a0a", minHeight: "70vh" }}>
      {/* Header image */}
      <div style={{ width: "100%", maxHeight: 320, overflow: "hidden" }}>
        <img
          src={post.img}
          alt={post.title}
          style={{ width: "100%", height: 320, objectFit: "cover", display: "block", opacity: 0.6 }}
        />
      </div>

      <div className="container py-5">
        {/* Back */}
        <div className="mb-4">
          <Link
            to="/"
            onClick={() => sessionStorage.setItem("scrollTo", "blog")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "rgba(255,255,255,0.4)",
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            <ArrowLeft size={14} />
            Recursos
          </Link>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Meta */}
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--color-indigo-text)",
                display: "block",
                marginBottom: 12,
              }}
            >
              {post.category} · {post.date}
            </span>

            <h1
              style={{
                color: "#fff",
                fontWeight: 800,
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                lineHeight: 1.15,
                marginBottom: "1.5rem",
              }}
            >
              {post.title}
            </h1>

            <p
              style={{
                color: "rgba(255,255,255,0.5)",
                fontSize: 16,
                lineHeight: 1.7,
                paddingBottom: "2rem",
                marginBottom: "2rem",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {post.excerpt}
            </p>

            {/* Article body */}
            <div style={{ maxWidth: 680 }}>
              {post.blocks.map((block, i) =>
                block.type === "h3" ? (
                  <h3
                    key={i}
                    style={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "clamp(1rem, 2vw, 1.25rem)",
                      marginTop: "2rem",
                      marginBottom: "0.75rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {block.text}
                  </h3>
                ) : (
                  <p
                    key={i}
                    style={{
                      color: "rgba(255,255,255,0.65)",
                      fontSize: 15,
                      lineHeight: 1.8,
                      marginBottom: "1.25rem",
                    }}
                  >
                    {block.text}
                  </p>
                )
              )}
            </div>

            {/* CTA */}
            <div
              style={{
                marginTop: "3rem",
                paddingTop: "2rem",
                borderTop: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "1rem",
              }}
            >
              <div>
                <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>
                  Por {post.author}
                </span>
              </div>
              <a
                href={waLink(WA_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="at-btn rounded-3"
                style={{
                  background: "var(--color-terracota)",
                  color: "#fff",
                  border: "none",
                  display: "inline-flex",
                  textDecoration: "none",
                  fontSize: 13,
                }}
              >
                <span>
                  <span className="text-1">Hablar con Haza</span>
                  <span className="text-2">Hablar con Haza</span>
                </span>
              </a>
            </div>

            {/* Other articles */}
            <div style={{ marginTop: "3rem" }}>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.25)",
                  display: "block",
                  marginBottom: "1rem",
                }}
              >
                Más artículos
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {BLOG_POSTS.filter((p) => p.slug !== slug).map((p) => (
                  <Link
                    key={p.slug}
                    to={`/blog/${p.slug}`}
                    style={{
                      color: "rgba(255,255,255,0.45)",
                      textDecoration: "none",
                      fontSize: 13,
                      lineHeight: 1.4,
                      paddingBottom: 8,
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#fff")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.45)")}
                  >
                    {p.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
