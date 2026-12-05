const navigation = performance.getEntriesByType("navigation")[0];

if (navigation?.type === "reload") {
  history.scrollRestoration = "manual";

  const resetScroll = () => {
    if (location.hash) {
      history.replaceState(history.state, "", location.pathname + location.search);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  };

  resetScroll();
  window.addEventListener("pageshow", resetScroll, { once: true });
}
