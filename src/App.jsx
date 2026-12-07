import { useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";

import Root from "./components/Root";
import HomePage from "./Pages/HomePage";
import AboutUsPage from "./Pages/AboutUsPage";
import ProductsPage from "./Pages/Products";
import ContactUs from "./Pages/ContactUs";
import ProductDetails from "./Pages/ProductDetails";
import CartPage from "./Pages/CartPage";
import NotFoundPage from "./Pages/NotFoundPage";
import CheckoutPage from "./Pages/CheckoutPage";
import OrderSuccessPage from "./Pages/OrderSuccessPage";
import FAQPage from "./Pages/FAQPage";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import WhatsAppButton from "./components/WhatsAppButton";
import BackToTopButton from "./components/BackToTopButton";
import MaintenancePage from "./Pages/MaintenancePage";
import CustomCursor from "./components/CustomCursor";
import LoadingScreen from "./components/LoadingScreen";

const MAINTENANCE_MODE =
  import.meta.env.VITE_MAINTENANCE_MODE === "true";

const router = createBrowserRouter([
  {
    
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutUsPage /> },
      { path: "products", element: <ProductsPage /> },
      { path: "shop", element: <ProductsPage /> },
      { path: "product/:slug", element: <ProductDetails /> },
      { path: "cart", element: <CartPage /> },
      { path: "checkout", element: <CheckoutPage /> },
      { path: "order-success", element: <OrderSuccessPage /> },
      { path: "contact", element: <ContactUs /> },
      { path: "faq", element: <FAQPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

const MINIMUM_LOADING_DURATION_MS = 1000;

const getInitialProgress = () => {
  if (typeof document === "undefined") return 100;
  if (document.readyState === "complete") return 80;
  if (document.readyState === "interactive") return 55;
  return 25;
};

export default function App() {
  const [isLoading, setIsLoading] = useState(
    () => typeof document !== "undefined"
  );
  const [loadingProgress, setLoadingProgress] = useState(getInitialProgress);

  useEffect(() => {
    if (!isLoading) return undefined;

    let cancelled = false;
    let rafId = null;
    let finishTimer = null;
    const startedAt = performance.now();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const minDuration = prefersReducedMotion ? 0 : MINIMUM_LOADING_DURATION_MS;

    let domLoaded = document.readyState !== "loading";
    let windowLoaded = document.readyState === "complete";
    let fontsSettled =
      !document.fonts || document.fonts.status === "loaded";

    const finishLoading = () => {
      if (cancelled) return;
      setLoadingProgress(100);

      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, minDuration - elapsed);

      if (remaining > 0) {
        finishTimer = window.setTimeout(() => {
          if (!cancelled) {
            setIsLoading(false);
          }
        }, remaining);
      } else {
        rafId = requestAnimationFrame(() => {
          if (!cancelled) {
            setIsLoading(false);
          }
        });
      }
    };

    const updateProgress = () => {
      if (cancelled) return;

      let next = 25;
      if (domLoaded) next = 50;
      if (fontsSettled) next = Math.max(next, 75);
      if (windowLoaded) next = fontsSettled ? 100 : 90;

      setLoadingProgress((prev) => Math.max(prev, next));

      if (windowLoaded && fontsSettled) {
        finishLoading();
      }
    };

    const handleDOMContentLoaded = () => {
      domLoaded = true;
      updateProgress();
    };

    const handleWindowLoad = () => {
      domLoaded = true;
      windowLoaded = true;
      updateProgress();
    };

    if (windowLoaded && fontsSettled) {
      rafId = requestAnimationFrame(updateProgress);
    }

    if (!domLoaded) {
      document.addEventListener("DOMContentLoaded", handleDOMContentLoaded, {
        once: true,
      });
    }

    if (!windowLoaded) {
      window.addEventListener("load", handleWindowLoad, { once: true });
    }

    if (!fontsSettled && document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          fontsSettled = true;
          updateProgress();
        })
        .catch(() => {
          fontsSettled = true;
          updateProgress();
        });
    }

    return () => {
      cancelled = true;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      if (finishTimer !== null) {
        window.clearTimeout(finishTimer);
      }
      document.removeEventListener(
        "DOMContentLoaded",
        handleDOMContentLoaded
      );
      window.removeEventListener("load", handleWindowLoad);
    };
  }, [isLoading]);

  return (
    <LanguageProvider>
      <CustomCursor />
      <LoadingScreen isVisible={isLoading} progress={loadingProgress} />
      {MAINTENANCE_MODE ? (
        <MaintenancePage />
      ) : (
        <>
          <RouterProvider router={router} />
          <WhatsAppButton />
          <BackToTopButton />
        </>
      )}

      <Analytics />
      <SpeedInsights />
    </LanguageProvider>
  );
}
