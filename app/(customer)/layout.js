import Navbar from "@/components/customer/Navbar";
import TopNavbar from "@/components/customer/TopNavbar";
import Footer from "@/components/customer/Footer";
import "../globals.css";

export const metadata = {
    title: "SHOP.CO",
    description: "Find clothes that match your style",
};

export default function CustomerLayout({ children, auth }) {
    return (
        <main className="bg-white font-sans text-black antialiased">
            <TopNavbar />
            <Navbar />
            {children}
            <Footer />
        </main>
    );
}