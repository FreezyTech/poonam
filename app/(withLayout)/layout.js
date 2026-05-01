import Navbar from "@/component/layout/Navbar/Navbar";
import Footer from "@/component/layout/Footer/Footer";

export default function WithLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
