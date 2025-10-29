"use client";

export default function AboutPage() {
  return (
    <main className="bg-background-light dark:bg-background-dark font-display text-black dark:text-white">
      {/* Section 1 - Hero */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter">
              About Footwear Emporium
            </h1>
            <p className="mt-4 text-lg text-black/60 dark:text-white/60">
              Crafting quality footwear since 2010. We believe in style,
              comfort, and durability that steps with you.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2 - Our Story */}
      <section className="pb-20 md:pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <img
                alt="Shoe crafting process"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB93VUCKSpdR8Q4WKDeB_qCxxwH1hG9nWHAURIKAyOGkg-JuGLGPLEs2HnE6kCn8OAL781VUkRvfQY4FjIPw-0AHTRYQA9DVj62s4IH_Vf6Z1oqJNLaljbxSBvKBSI6k36Dl8WWOXImFjbsLbbhRoqxCvhgjKWzsUPqPDMp6-xA9lS2_N_vf7qBinnZ7kGhWR3cR3JemCch9dPYKqBCDt9p0vFKQ_tVlk6gfuwoqkB653760bZVZ2w4azW1bpD-lVl6YThZwtA4hqs8"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Story</h2>
              <p className="text-black/70 dark:text-white/70 leading-relaxed mb-6">
                Founded on a passion for exceptional footwear, Footwear
                Emporium started as a small workshop dedicated to reviving the
                art of shoemaking. We've grown into a brand synonymous with
                quality, combining timeless designs with modern innovation.
              </p>
              <button className="bg-primary text-black font-bold py-3 px-8 rounded-lg hover:bg-primary/90 transition-all transform hover:scale-105 shadow-lg">
                Discover Our History
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 - Mission & Values */}
      <section className="bg-white dark:bg-black/20 py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Our Mission & Values
            </h2>
            <p className="mt-4 text-lg text-black/60 dark:text-white/60">
              We are driven by a simple yet powerful mission: to provide our
              customers with footwear that doesn't just look good, but feels
              great and lasts long.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Quality Craftsmanship",
                desc: "Every stitch matters. We use only the finest materials and artisanal techniques to ensure superior quality.",
                icon: (
                  <svg
                    className="h-8 w-8 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L10 12l4.293 4.293a1 1 0 010 1.414L12 20m8-8l-2.293-2.293a1 1 0 00-1.414 0L12 14l-4.293-4.293a1 1 0 00-1.414 0L4 12"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
              },
              {
                title: "Innovative Design",
                desc: "We blend classic styles with contemporary trends to create footwear that is both timeless and modern.",
                icon: (
                  <svg
                    className="h-8 w-8 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
              },
              {
                title: "Customer Focus",
                desc: "Our customers are at the heart of everything we do. We strive to exceed expectations with every pair.",
                icon: (
                  <svg
                    className="h-8 w-8 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
              },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-xl bg-background-light dark:bg-background-dark shadow-lg"
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 dark:bg-primary/20 mx-auto mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-black/60 dark:text-white/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
