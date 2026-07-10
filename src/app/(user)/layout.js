import UserHeader from '@/components/UserHeader';
import Footer from '@/components/Footer';

export default function UserLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <UserHeader />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
