import { Route, Routes } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Home4Page from "@/pages/Home4Page";
import ProductPage from "@/pages/ProductPage";
import BlogPostPage from "@/pages/BlogPostPage";
import NotFoundPage from "@/pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout headerStyle={4} footerStyle={1} />}>
        <Route path="/" element={<Home4Page />} />
        <Route path="/producto/:slug" element={<ProductPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
      </Route>
      <Route element={<MainLayout headerStyle={4} footerStyle={1} />}>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
