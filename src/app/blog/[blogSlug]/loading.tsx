import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BlogDetailSkeleton } from "@/components/blog/BlogStates";

export default function BlogDetailLoading() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-background">
        <BlogDetailSkeleton />
      </main>
      <Footer />
    </>
  );
}
