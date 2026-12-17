import CinematicBanner from "@/components/ui/CinematicBanner";

export default function BannerPreview() {
  return (
    <main className="min-h-screen bg-background">
      <section className="lv-container lv-section">
        <div className="lv-section-stack">
          <h1 className="lv-section-title">
            Cinematic Banner Preview
          </h1>

          <p className="lv-body">
            Responsive cinematic artwork testing.
          </p>
        </div>
      </section>

      <CinematicBanner eager />
    </main>
  );
}

