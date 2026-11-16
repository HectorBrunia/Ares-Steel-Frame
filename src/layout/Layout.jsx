import { Outlet } from "react-router";
import Footer from "../Components/Footer";
import NavBar from "../Components/NavBar";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

const Layout = () => {
  return (
    <div>
      <ScrollToTop />
      <NavBar />
      <WhatsAppButton />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Layout;
