import Sidebar from "@/components/admin/Sidebar";
import "../globals.css";
import TopNavbar from "@/components/admin/TopNavbar";
import AdminAuthGuard from "@/components/admin/AdminAuthGuard";

export const metadata = {
    title: "SHOP.CO",
    description: "Find clothes that match your style",
};

export default function AdminLayout({ children }) {
    return (
        <AdminAuthGuard>
            <div className="min-h-screen bg-[#F2F0F1] text-black">
                <Sidebar />

                <div className="min-h-screen lg:pl-[260px]">
                    <TopNavbar />
                    <div className="p-4 sm:p-6 lg:p-8">
                        {children}
                    </div>

                </div>
            </div>
        </AdminAuthGuard>
    );
}