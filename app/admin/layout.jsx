import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "SnapCart - Admin",
    description: "Soman Abbasi - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
