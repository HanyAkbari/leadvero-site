import Header from "@/components/layout/Header";

export default function NavigationPreview() {
  return (
    <div className="min-h-screen bg-background">

      <Header />

      <main className="lv-container lv-section">
        <h1 className="lv-section-title">
          Navigation Preview
        </h1>

        <p className="lv-body mt-4">
          Desktop, tablet and mobile header testing.
        </p>
      </main>

    </div>
  );
}

