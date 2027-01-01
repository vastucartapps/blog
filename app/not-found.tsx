import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "@/styles/heritage-blog.css";
import "@/styles/heritage-authors.css";

/** Without this file a wrong address shows a plain black page. */
export default function NotFound() {
  return (
    <>
      <Header />
      <main className="vc-au-page">
        <div className="vc-au-container" style={{ padding: "72px 16px 96px", textAlign: "center" }}>
          <h1 className="vc-au-title">This page could not be found</h1>
          <p className="vc-au-sub" style={{ margin: "18px auto 28px" }}>
            The address may be mistyped, or the article is not published yet.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
            <Link href="/" className="bl-btn-ox">Go to the blog home</Link>
            <Link href="/search" className="bl-btn-parch">Search articles</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
