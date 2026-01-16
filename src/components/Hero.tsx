export default function Hero({ onGetStarted }: any) {
  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6">
      <div className="max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Learn Smarter with <span className="text-primary">Mentora</span>
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          A modern LMS platform to manage courses, track progress, and empower
          learning.
        </p>
        <button
          onClick={onGetStarted}
          className="px-8 py-4 rounded-xl bg-primary text-white text-lg hover:scale-105 transition"
        >
          Get Started
        </button>
      </div>
    </section>
  );
}
