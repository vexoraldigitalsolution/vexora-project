import { ArrowLeft } from "lucide-react";
import { Badge, Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container size="sm">
        <div className="text-center">
          <Badge variant="outline">404</Badge>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-4 text-base text-muted sm:text-lg">
            The page you&apos;re looking for doesn&apos;t exist or may have been
            moved.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/" size="lg">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
