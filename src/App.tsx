import { MotionConfig, motion } from "motion/react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { useRouteScrollFix } from "./hooks/useRouteScrollFix";
import { EASE, prefersReducedMotion } from "./lib/motion";
import { useTheme } from "./theme";
import { StoryField } from "./components/story/StoryField";
import { StoryCaption } from "./components/story/StoryCaption";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";
import { Navbar } from "./components/Navbar";
import { ScrollProgress } from "./components/ScrollProgress";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { ProjectPage } from "./pages/ProjectPage";
import { Line } from "./pages/Line";

export default function App() {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion={prefersReducedMotion ? "always" : "never"}>
      {location.pathname === "/" ? (
        // The line owns the whole viewport and drives itself.
        <Line />
      ) : location.pathname.startsWith("/work/") ? (
        // Case studies share the story's look, not the long-form site's.
        <Routes location={location}>
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="*" element={<Navigate to="/#interfaces" replace />} />
        </Routes>
      ) : (
        <ScrollingSite />
      )}
    </MotionConfig>
  );
}

/**
 * The long-form site: the scrolling portfolio at /classic, with the particle
 * field behind it.
 */
function ScrollingSite() {
  useSmoothScroll();
  useRouteScrollFix();
  const location = useLocation();
  const { theme } = useTheme();

  return (
    <div className="grain relative">
      {/* One particle field behind every page, so the story carries across
          routes. 100lvh keeps it from resizing as mobile browser bars
          show and hide. */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[100lvh]">
        <ErrorBoundary>
          <StoryField className="h-full w-full" theme={theme} />
        </ErrorBoundary>
      </div>
      <StoryCaption />

      <ScrollProgress />
      <Navbar />
      <main>
        {/* Each page comes into focus as you arrive on it. */}
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, filter: "blur(12px)" }}
          animate={{ opacity: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <Routes location={location}>
            <Route path="/classic" element={<Home />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
