import { NavbarServer } from "./_components/navigation/navbar-server";
import { Footer } from "./_components/footer/footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <NavbarServer />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
