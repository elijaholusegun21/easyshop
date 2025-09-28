import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar"; 
import Footer from "../components/Footer";   

const MainLayout = () => {
  const location = useLocation();

  // pages where navbar + footer should not appear
  const authRoutes = ["/login", "/signup"];

  const shouldHideLayout = authRoutes.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar (hide on login/signup) */}
      {!shouldHideLayout && <Navbar />}

      {/* Main content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer (hide on login/signup) */}
      {!shouldHideLayout && <Footer />}
    </div>
  );
};

export default MainLayout;
