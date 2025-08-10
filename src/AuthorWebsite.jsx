import React from "react";
import { motion } from "framer-motion";

const SITE = {
  name: "Jake Harner",
  tagline: "Psychological thrillers, urban fantasy, and the places between.",
  ctaPrimary: "Contact the Author",
  ctaSecondary: "Explore the Library",
  email: "author@jakeharner.com",
};

const sections = {
  pages: [
    { name: "Home", id: "home" },
    { name: "About the Author", id: "about" },
    { name: "Library", id: "library" },
    { name: "Blog", id: "blog" },
    { name: "Contact", id: "contact" },
  ],
};

const container = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function AuthorWebsite() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-bold tracking-tight text-lg">{SITE.name}</a>
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
            {sections.pages.map((page) => (
              <a key={page.id} href={`#${page.id}`} className="hover:text-neutral-600">
                {page.name}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center rounded-2xl border border-neutral-900 px-4 py-2 text-sm font-medium hover:bg-neutral-900 hover:text-white"
          >
            {SITE.ctaPrimary}
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <motion.div initial="hidden" animate="show" variants={container}>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Welcome to the official site of {SITE.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-neutral-700">
              {SITE.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#library"
                className="rounded-2xl bg-neutral-900 text-white px-6 py-3 font-medium hover:bg-neutral-800"
              >
                {SITE.ctaSecondary}
              </a>
              <a
                href="#about"
                className="rounded-2xl border border-neutral-300 px-6 py-3 font-medium hover:bg-neutral-50"
              >
                Learn More About the Author
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">About {SITE.name}</h2>
          <p className="mt-4 text-neutral-700">
            Jake Harner is a storyteller who blends gripping psychological tension with immersive worldbuilding. His works invite readers to question reality and explore the edges of the human psyche.
          </p>
        </div>
      </section>

      {/* Library */}
      <section id="library" className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Library</h2>
          <p className="mt-4 text-neutral-700">Explore Jake's works-in-progress and published fiction, each linking to details or samples.</p>
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Blog</h2>
          <p className="mt-4 text-neutral-700">Updates, behind-the-scenes looks at the writing process, and announcements.</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-2xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Contact the Author</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = `mailto:${SITE.email}`;
            }}
            className="mt-8 grid gap-4"
          >
            <label className="grid gap-1">
              <span className="text-sm font-medium">Name</span>
              <input type="text" required className="rounded-xl border border-neutral-300 px-3 py-2" placeholder="Your Name" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm font-medium">Email</span>
              <input type="email" required className="rounded-xl border border-neutral-300 px-3 py-2" placeholder="you@example.com" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm font-medium">Message</span>
              <textarea rows={5} className="rounded-xl border border-neutral-300 px-3 py-2" placeholder="Your message..." />
            </label>
            <button type="submit" className="rounded-2xl bg-neutral-900 px-5 py-3 font-medium text-white hover:bg-neutral-800">Send</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-neutral-600 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <nav className="flex items-center gap-4">
            <a href="#home" className="hover:text-neutral-800">Home</a>
            <a href="#privacy" className="hover:text-neutral-800">Privacy</a>
            <a href="#terms" className="hover:text-neutral-800">Terms</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
