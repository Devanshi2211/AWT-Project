// Dashboard Layout for protected routes
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
