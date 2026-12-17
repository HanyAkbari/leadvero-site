import Footer from "@/components/layout/Footer";

export default function FooterPreview() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="lv-container lv-section flex-1">
        <div className="lv-section-stack">
          <h1 className="lv-section-title">
            Footer Preview
          </h1>

          <p className="lv-body">
            Desktop, tablet and mobile footer testing.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}

