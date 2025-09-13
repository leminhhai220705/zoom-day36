import { useEffect } from "react";
import { useLocation } from "react-router";

const ScrollToTop = () => {
  const location = useLocation();

  useEffect(() => {
    const scrollTop = () => {
      window.scrollTo(0, 0);
    };

    scrollTop();
  }, [location.pathname]);

  return null;
};

export default ScrollToTop;
