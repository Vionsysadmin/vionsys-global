import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/layout/Section";
import { BlogListingSkeleton } from "@/components/blog/BlogStates";

export default function BlogLoading() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-background">
        <Section
          id="blog-hero"
          showBackground={true}
          backgroundIntensity={0.65}
          showGrid={true}
          showOrbs={true}
          showParticles={false}
          padding="none"
          className="pt-28 pb-12 sm:pt-36 sm:pb-16"
        >
          <div className="mx-auto max-w-3xl text-center space-y-5">
            <div className="mx-auto h-7 w-48 rounded-full bg-surface-muted animate-pulse motion-reduce:animate-none" />
            <div className="mx-auto h-12 sm:h-14 w-3/4 rounded-xl bg-surface-muted animate-pulse motion-reduce:animate-none" />
            <div className="mx-auto h-5 w-2/3 rounded-lg bg-surface-muted animate-pulse motion-reduce:animate-none" />
          </div>
        </Section>

        <Section
          id="blog-listing"
          showBackground={false}
          padding="none"
          className="pb-20 sm:pb-24"
        >
          <div className="mx-auto max-w-7xl">
            <BlogListingSkeleton />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
