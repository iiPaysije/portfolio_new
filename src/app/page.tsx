"use client";
import React from "react";
import Image from "next/image";

export default function Home() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' }
  ];

  return (
    <div className="font-sans flex flex-col min-h-screen">
      <nav
        role="navigation"
        aria-label="Main"
        className="sticky top-0 z-50 bg-[var(--background)] text-[var(--foreground)] shadow-[0_2px_8px_rgba(255,255,255,0.12)]"
      >
  <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 py-3">
          {/* Mobile bar */}
          <div className="flex items-center justify-between sm:hidden">
            <a
              href="#hero"
              className="text-lg font-semibold tracking-tight focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1"
            >
              Pavle Ljubenovic
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-controls="mobile-menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
              className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 hover:bg-black/5 dark:hover:bg-white/5"
            >
              {mobileOpen ? (
                // Close (X) icon
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                // Hamburger icon
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center justify-center gap-4 sm:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base sm:text-lg font-medium hover:text-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="sm:hidden border-t border-white/10 bg-[var(--background)]"
          >
            <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 py-3 flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium hover:text-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1 py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
      <main className="flex flex-col items-center flex-1 w-full">
        {/* Hero Section */}
  <section id="hero" className="w-full min-h-screen flex flex-col justify-center items-center text-center px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <Image
              src="/profi.jpg"
              alt="Pavle Ljubenovic profile"
              width={160}
              height={160}
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover shadow-lg border-4 border-white dark:border-gray-800"
              priority
            />
            <div>
              <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-black dark:text-white mb-6">Pavle Ljubenovic</h1>
              <div className="flex justify-center gap-6 mb-4">
                <a href="https://github.com/iiPaysije" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2C6.477 2 2 6.484 2 12.012c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.529 2.341 1.088 2.91.832.091-.646.35-1.088.636-1.34-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.847-2.338 4.695-4.566 4.944.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.579.688.481A10.013 10.013 0 0022 12.012C22 6.484 17.523 2 12 2z" />
                  </svg>
                </a>
                <a href="mailto:pavle.ljubenovic@email.com" aria-label="Email">
                  <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16.5 8.25l-4.5 3.75-4.5-3.75M21 6.75v10.5a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 17.25V6.75A2.25 2.25 0 015.25 4.5h13.5A2.25 2.25 0 0121 6.75z" />
                  </svg>
                </a>
                <a href="tel:+1234567890" aria-label="Phone">
                  <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5.75A2.25 2.25 0 015.25 3.5h2.5A2.25 2.25 0 0110 5.75v2.5A2.25 2.25 0 017.75 10.5h-2.5A2.25 2.25 0 013 8.25v-2.5zm0 12.5A2.25 2.25 0 015.25 20.5h2.5A2.25 2.25 0 0110 18.25v-2.5A2.25 2.25 0 017.75 13.5h-2.5A2.25 2.25 0 013 15.75v2.5zm11-12.5A2.25 2.25 0 0116.25 3.5h2.5A2.25 2.25 0 0121 5.75v2.5A2.25 2.25 0 0118.75 10.5h-2.5A2.25 2.25 0 0114 8.25v-2.5zm0 12.5A2.25 2.25 0 0116.25 20.5h2.5A2.25 2.25 0 0121 18.25v-2.5A2.25 2.25 0 0118.75 13.5h-2.5A2.25 2.25 0 0114 15.75v2.5z" />
                  </svg>
                </a>
              </div>
              <p className="text-2xl sm:text-3xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">Building digital experiences with precision and passion.</p>
              <div className="mt-4">
                <a
                  href="/Pavle%20Cljubenovic%20CV%20final.pdf"
                  download="Pavle_Cljubenovic_CV.pdf"
                  className="inline-flex items-center justify-center rounded-md bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 text-sm sm:text-base font-semibold shadow transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* About Me Section */}
  <section id="about" className="w-full min-h-screen flex flex-col justify-center items-center text-center px-4 sm:px-6">
          <h2 className="text-3xl font-bold mb-4 text-black dark:text-white">About Me</h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300">
            Hi, I&apos;m Pavle Ljubenovic — an aspiring backend developer who enjoys solving problems and learning new things. I&apos;m just getting started in the tech world, but I&apos;m passionate about writing clean, efficient code and being part of a team that builds useful, real-world solutions. I care about user satisfaction and love the challenge of turning feedback into better experiences. Right now, I&apos;m focused on growing my skills, learning from others, and contributing wherever I can.
          </p>
        </section>
        {/* Experience Section */}
  <section id="experience" className="w-full min-h-screen flex flex-col justify-center items-center text-center px-4 sm:px-6">
          <h2 className="text-3xl font-bold mb-4 text-black dark:text-white">Experience</h2>
          <div className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300 text-left">
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-black dark:text-white">Piktogram Studio</h3>
              <p className="italic">Junior Backend Developer &mdash; January 2022 to April 2023</p>
              <ul className="list-disc list-inside mt-2">
                <li><strong>Chess Challenge</strong> (JavaScript, Cordova, HTML, CSS): Isolated and fixed game breaking problems, such as players move counter, written function that rewards players for quick completion of a given challenge and implemented ads reward system that allows skipping levels.</li>
                <li><strong>Piktogram WooCommerce Export</strong> (PHP plugin for WordPress): Created the plugin from the ground up using plain PHP. It exports all WooCommerce products into one CSV file, and zips all images for products within the same directory. Also, it allows users to import products using CSV and ZIP file combination.</li>
                <li><strong>Knauf Insulation Survey</strong> (PHP, MySQL): Implemented logic for dynamically skipping questions based on users answers. Handled possible errors, and added some security features for SQL queries.</li>
              </ul>
            </div>
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-black dark:text-white">Develomon</h3>
              <p className="italic">Junior PHP Developer &mdash; April 2023 to September 2023</p>
              <ul className="list-disc list-inside mt-2">
                <li><strong>Lugonja Admin Panel</strong> (Symfony framework, EasyAdmin, SQL): Created fully working admin panel from the ground up using Symfony and EasyAdmin for Lugonja dermatology. Made completely new database and migrated data from old database using batch SQL queries (around 60,000 entries).</li>
                <li>Developed features for the admin panel such as: patient preview and administration, making appointments, adding anamneses, listing all patients, preview of catalogues, login system for doctors, and printing/sending anamnesis to email.</li>
              </ul>
            </div>
          </div>
        </section>
        {/* Education Section */}
  <section id="education" className="w-full min-h-screen flex flex-col justify-center items-center text-center px-4 sm:px-6">
          <h2 className="text-3xl font-bold mb-4 text-black dark:text-white">Education</h2>
          <div className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300 text-left">
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-black dark:text-white">Gimnazija Paracin</h3>
              <p className="italic">2014 - 2018</p>
            </div>
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-black dark:text-white">Metropolitan University</h3>
              <p className="italic">2018 - 2021</p>
              <ul className="list-disc list-inside mt-2">
                <li>Software Engineering</li>
                <p>Java SE - Java EE - HTML&CSS - Mysql - PowerDesigner </p>
                <p>The courses at the university were focused at Java programming language. Projects such as musical equipment store, library book renting system were developed. Every project had full documentation. Some more complex fake softwares were drawn using PowerDesigner with useCase scenarios, database schema and software class diagrams.</p>
              </ul>
            </div>
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-black dark:text-white">ITAcademy</h3>
              <p className="italic">2021 - 2022</p>
              <ul className="list-disc list-inside mt-2">
                <li>Android app development (1 year course)</li>
              </ul>
            </div>
          </div>
        </section>
        {/* Contact Section */}
  <section id="contact" className="w-full min-h-screen flex flex-col justify-center items-center text-center px-4 sm:px-6">
          <h2 className="text-3xl font-bold mb-4 text-black dark:text-white">Contact</h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300 px-4 mb-6">
            Want to collaborate or just say hi? I’d love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-2xl px-4">
            <a
              href="mailto:pavleljubenovic99@gmail.com"
              className="inline-flex items-center justify-center rounded-md bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 text-sm sm:text-base font-semibold shadow transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:flex-1 text-center"
            >
              Email Me
            </a>
            <a
              href="/Pavle%20Cljubenovic%20CV%20final.pdf"
              download="Pavle_Cljubenovic_CV.pdf"
              className="inline-flex items-center justify-center rounded-md bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 text-sm sm:text-base font-semibold shadow transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:flex-1 text-center"
            >
              Download CV
            </a>
            <a
              href="https://github.com/iiPaysije"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 text-sm sm:text-base font-semibold shadow transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:flex-1 text-center"
            >
              GitHub
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
