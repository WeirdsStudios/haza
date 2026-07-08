import { Route, Routes } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Home4Page from "@/pages/Home4Page";
import NotFoundPage from "@/pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout headerStyle={4} footerStyle={1} />}>
        <Route path="/" element={<Home4Page />} />
      </Route>
      <Route element={<MainLayout headerStyle={4} footerStyle={1} />}>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
