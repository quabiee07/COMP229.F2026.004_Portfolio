import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import RouteFallback from "./RouteFallback";

/**
 * Shared shell for every portfolio page: header, page content, footer.
 */
function Layout() {
  return (
    <div className="site-wrapper">
      <Header />
      <Suspense fallback={<RouteFallback />}>
        <Outlet />
      </Suspense>
      <Footer />
    </div>
  );
}

export default Layout;
