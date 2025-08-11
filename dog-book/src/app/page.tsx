import AuthGuard from "@/components/AuthGuard";
import Layout from "@/components/Layout";
import DashboardContent from "@/components/DashboardContent";

export default function HomePage() {
  return (
    <AuthGuard requireAuth={true}>
      <Layout title="Dashboard">
        <DashboardContent />
      </Layout>
    </AuthGuard>
  );
}
