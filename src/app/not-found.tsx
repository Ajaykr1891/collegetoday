import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Navbar solid />
      <main id="main" tabIndex={-1} className="outline-none">
        <Container className="flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
          <p aria-hidden className="font-display text-7xl text-saffron-700">404</p>
          <h1 className="font-display mt-4 text-3xl text-navy-900">Page not found</h1>
          <p className="mt-2 text-navy-700/80">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
          <Button href="/" className="mt-8">Back to Home</Button>
        </Container>
      </main>
      <Footer />
    </>
  );
}
