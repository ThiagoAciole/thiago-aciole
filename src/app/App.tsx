import { Theme } from "@radix-ui/themes";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Footer, Header, ScrollToTop } from "../components";
import { ProjectDrawer } from "../components/ProjectDrawer";
import { useTheme } from "../context/ThemeContext";
import { HomePage } from "../pages/Home";
import { ProjectDetailPage } from "../pages/ProjectDetail";
import { getDrawerState } from "./drawerState";

function AppRoutes() {
  const location = useLocation();
  const { backgroundLocation } = getDrawerState(location.state);

  return (
    <>
      <Routes location={backgroundLocation ?? location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projetos/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route path="/projetos/:slug" element={<ProjectDrawer />} />
        </Routes>
      )}
    </>
  );
}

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
          <AppRoutes />
        </main>
        <Footer />
      </BrowserRouter>
    </Theme>
  );
}
