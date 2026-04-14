import Navbar from "@/components/layout/Navbar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center text-muted text-sm">
          <p>&copy; {new Date().getFullYear()} All Rights Reserved by Vasudev Gitesh</p>
          <p className="mt-1 text-muted/60">Treknology — Plan Your Next Adventure</p>
        </div>
      </footer>
    </>
  );
}
