import { Theme } from "@radix-ui/themes";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Footer, Header, ScrollToTop } from "../components";
import { useTheme } from "../context/ThemeContext";
import { HomePage } from "../pages/Home";
import { ProjectDetailPage } from "../pages/ProjectDetail";

export default function App() {
  const { theme } = useTheme();

  return (
    <Theme
      accentColor="gray"
      grayColor="gray"
      panelBackground="solid"
      scaling="100%"
      appearance={theme}
    >
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projetos/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </Theme>
  );
}
