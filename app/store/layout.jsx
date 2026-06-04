import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "SnapCart - Store Dashboard",
    description: "Soman Abbasi - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
