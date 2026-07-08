import { Link } from "react-router-dom";
import ArticleCard1 from "@/shared/cards/ArticleCard1";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ARTICLES = [
    {
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/necesitas-sitio-web",
        linkAuthor: "/",
        img: "/assets/imgs/pages/img-97.webp",
        category: "Estrategia Digital",
        title: "5 señales de que tu negocio necesita un sitio web ya (y no Instagram)",
        excerpt: "Las redes sociales se rentan, los clientes de Google son tuyos para siempre. Si llevas más de 2 años operando sin sitio propio, esto te cuesta más de lo que crees.",
        author: "Haza Munguia",
        date: "Junio 2025",
    },
    {
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/whatsapp-no-es-suficiente",
        linkAuthor: "/",
        img: "/assets/imgs/pages/img-98.webp",
        category: "Ventas",
        title: "¿Por qué WhatsApp ya no es suficiente para conseguir clientes nuevos?",
        excerpt: "WhatsApp cierra ventas pero no las genera. Te explicamos la diferencia entre atender clientes y conseguir clientes nuevos — y cómo tu sitio web hace el segundo trabajo.",
        author: "Haza Munguia",
        date: "Mayo 2025",
    },
    {
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/plan-negocio-vs-tienda",
        linkAuthor: "/",
        img: "/assets/imgs/pages/img-99.webp",
        category: "Guía de Compra",
        title: "Plan Negocio vs Plan Tienda: ¿cuál necesita tu negocio hoy?",
        excerpt: "Si vendes servicios o quieres que te encuentren en Google, el Plan Negocio es suficiente. Si vendes productos físicos y quieres cobrar en línea, el Plan Tienda es el camino.",
        author: "Haza Munguia",
        date: "Abril 2025",
    },
    {
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/costo-sin-sitio-web",
        linkAuthor: "/",
        img: "/assets/imgs/pages/img-100.webp",
        category: "ROI",
        title: "¿Cuánto te cuesta no tener sitio web? Los números que nadie hace",
        excerpt: "Cada mes sin sitio es un cliente que buscó en Google y eligió a tu competencia. Estimamos cuántos clientes pierdes y cuánto dinero representa al año.",
        author: "Haza Munguia",
        date: "Marzo 2025",
    },
];

export default function Section8() {
    return (
        <section id="blog" className="home-4-section-8 bg-cover pt-120 pb-120">
            <div className="container">
                <div className="row align-items-end mb-50">
                    <div className="col-lg-3">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">RECURSOS</span>
                                <span className="text-2">RECURSOS</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h3 className="alt-section-title lh-1 neutral-900 fw-700 mb-30 reveal-text mb-0">
                            Para tu negocio
                        </h3>
                    </div>
                    <div className="col-lg-4 col-md-8">
                        <p className="fz-font-lg neutral-900 fw-500 mb-0">
                            Guías prácticas para dueños de negocio que quieren entrar a internet sin gastar de más.
                        </p>
                    </div>
                    <div className="col-lg-3 col-md-4 ms-auto text-md-end">
                        <div className="at-service-btn pt-30">
                            <Link to="/blog" className="at-btn">
                                <span>
                                    <span className="text-1">Ver todos los artículos</span>
                                    <span className="text-2">Ver todos los artículos</span>
                                </span>
                                <i>
                                    {ARROW_SVG}
                                    {ARROW_SVG}
                                </i>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="row g-3">
                    {ARTICLES.map((article) => (
                        <ArticleCard1
                            key={article.img}
                            classList={article.classList}
                            category={article.category}
                            linkPost={article.linkPost}
                            linkAuthor={article.linkAuthor}
                            img={article.img}
                            title={article.title}
                            excerpt={article.excerpt}
                            author={article.author}
                            date={article.date}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
