import { useState, useEffect, useCallback } from "react";

const pathToPage = (path) => {
  const clean = path.replace(/^\//, "").split("/")[0];
  if (!clean || clean === "intro") return "home";
  if (clean === "login" || clean === "signup") return "auth";
  if (clean === "sponsorPage") return "sponsor";
  if (clean === "focus") return "pillars";
  if (clean === "team") return "volunteer";
  if (clean === "profile") return "profile";
  return clean;
};

export function useNavigation() {
  const [currentPage, setCurrentPage] = useState(() => pathToPage(window.location.pathname));
  const [pageParams, setPageParams] = useState({});

  const navigateTo = useCallback((pageKey, params = {}) => {
    setCurrentPage(pageKey);
    setPageParams(params);

    const path = pageKey === "home" ? "/" : `/${pageKey}`;
    window.history.pushState({ page: pageKey, params }, "", path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const replaceTo = useCallback((pageKey, params = {}) => {
    setCurrentPage(pageKey);
    setPageParams(params);

    const path = pageKey === "home" ? "/" : `/${pageKey}`;
    window.history.replaceState({ page: pageKey, params }, "", path);
  }, []);

  useEffect(() => {
    const handlePopState = (event) => {
      if (event.state && event.state.page) {
        setCurrentPage(event.state.page);
        setPageParams(event.state.params || {});
      } else {
        const fallback = pathToPage(window.location.pathname);
        setCurrentPage(fallback);
      }
    };

    window.addEventListener("popstate", handlePopState);

    // Initial state normalization
    if (!window.history.state) {
      window.history.replaceState(
        { page: currentPage, params: {} },
        "",
        currentPage === "home" ? "/" : `/${currentPage}`
      );
    }

    return () => window.removeEventListener("popstate", handlePopState);
  }, [currentPage]);

  return {
    currentPage,
    pageParams,
    navigateTo,
    replaceTo,
  };
}
