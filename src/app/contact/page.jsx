"use client";

export default function ContactPage() {
  return (
    <main className="bg-[#f5f6f8] dark:bg-[#101422] font-[Inter] min-h-screen flex flex-col items-center justify-center py-16 px-4">
      {/* عنوان الصفحة */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-black text-black dark:text-white leading-tight tracking-tight">
          Contact Us
        </h1>
        <p className="mt-4 text-lg text-black/60 dark:text-white/60 max-w-2xl mx-auto">
          Have a question or need assistance? We're here to help. Reach out to
          us through any of the channels below.
        </p>
      </section>

      {/* المحتوى */}
      <section className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        {/* النموذج */}
        <div className="bg-white dark:bg-black/20 p-8 lg:p-12 rounded-xl shadow-lg shadow-black/5">
          <h2 className="text-3xl font-bold text-black dark:text-white mb-6">
            Get in Touch
          </h2>
          <form className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="text-sm font-medium text-black/80 dark:text-white/80"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="John Doe"
                className="mt-2 w-full bg-[#f5f6f8] dark:bg-[#101422] border-transparent rounded-lg px-4 py-3 text-black dark:text-white focus:ring-[#0d46f2] focus:border-[#0d46f2]"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-black/80 dark:text-white/80"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="john.doe@example.com"
                className="mt-2 w-full bg-[#f5f6f8] dark:bg-[#101422] border-transparent rounded-lg px-4 py-3 text-black dark:text-white focus:ring-[#0d46f2] focus:border-[#0d46f2]"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="text-sm font-medium text-black/80 dark:text-white/80"
              >
                Subject
              </label>
              <input
                id="subject"
                type="text"
                placeholder="Question about an order"
                className="mt-2 w-full bg-[#f5f6f8] dark:bg-[#101422] border-transparent rounded-lg px-4 py-3 text-black dark:text-white focus:ring-[#0d46f2] focus:border-[#0d46f2]"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="text-sm font-medium text-black/80 dark:text-white/80"
              >
                Message
              </label>
              <textarea
                id="message"
                rows="5"
                placeholder="Your message..."
                className="mt-2 w-full bg-[#f5f6f8] dark:bg-[#101422] border-transparent rounded-lg px-4 py-3 text-black dark:text-white focus:ring-[#0d46f2] focus:border-[#0d46f2]"
              ></textarea>
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-[#0d46f2] text-white font-bold py-3 px-8 rounded-lg hover:bg-[#0b3de3] transition-all transform hover:scale-105 shadow-lg"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>

        {/* معلومات التواصل + الموقع */}
        <div className="space-y-12">
          {/* معلومات التواصل */}
          <div>
            <h3 className="text-2xl font-bold text-black dark:text-white mb-4">
              Contact Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-[#0d46f2]/10 dark:bg-[#0d46f2]/20 text-[#0d46f2] p-3 rounded-lg">
                  📍
                </div>
                <div>
                  <h4 className="font-semibold text-black dark:text-white">
                    Address
                  </h4>
                  <p className="text-black/60 dark:text-white/60">
                    123 Sneaker Avenue, Shoetown, ST 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#0d46f2]/10 dark:bg-[#0d46f2]/20 text-[#0d46f2] p-3 rounded-lg">
                  📞
                </div>
                <div>
                  <h4 className="font-semibold text-black dark:text-white">
                    Phone
                  </h4>
                  <p className="text-black/60 dark:text-white/60">
                    (123) 456-7890
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#0d46f2]/10 dark:bg-[#0d46f2]/20 text-[#0d46f2] p-3 rounded-lg">
                  ✉️
                </div>
                <div>
                  <h4 className="font-semibold text-black dark:text-white">
                    Email
                  </h4>
                  <p className="text-black/60 dark:text-white/60">
                    support@footwear.com
                  </p>
                </div>
              </div>
            </div>
          </div>

      
        </div>
      </section>
    </main>
  );
}
