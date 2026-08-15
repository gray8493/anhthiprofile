"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { Inter, Playfair_Display } from "next/font/google";
import { ArrowRight, Share2, Camera, Terminal, Phone, Mail, MapPin, ExternalLink, GraduationCap, Trophy, User, Target, Brain, Award, Code2, CheckCircle2 } from "lucide-react";

// Fonts
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"] });

export default function PortfolioApp() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Parallax effects
  const heroY = useTransform(scrollY, [0, 1000], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };

  // Fade up animation variant
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className={`min-h-screen bg-[#f8f7f6] text-slate-900 ${inter.className} selection:bg-[#d4af35]/30`}>

      {/* Sticky Nav */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-[#d4af35]/10 ${scrolled ? "bg-[#f8f7f6]/80 backdrop-blur-md" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`${playfair.className} text-2xl font-bold tracking-tighter text-[#1A1A1A]`}>A.T</span>
          </div>
          <div className="hidden md:flex items-center gap-12 text-sm uppercase tracking-[0.2em] font-medium">
            <a href="#about" onClick={(e) => scrollTo('about', e)} className="hover:text-[#d4af35] transition-colors">About</a>
            <a href="#skills" onClick={(e) => scrollTo('skills', e)} className="hover:text-[#d4af35] transition-colors">Skills</a>
            <a href="#experience" onClick={(e) => scrollTo('experience', e)} className="hover:text-[#d4af35] transition-colors">Experience</a>
            <a href="#projects" onClick={(e) => scrollTo('projects', e)} className="hover:text-[#d4af35] transition-colors">Projects</a>
            <a href="#contact" onClick={(e) => scrollTo('contact', e)} className="hover:text-[#d4af35] transition-colors">Contact</a>
          </div>
          <button onClick={(e) => scrollTo('contact', e)} className="border border-[#d4af35] px-6 py-2 text-xs uppercase tracking-widest font-bold hover:bg-[#d4af35] hover:text-white transition-all duration-300">
            Hire Me
          </button>
        </div>
      </nav>

      <main>
        {/* Hero / About Me */}
        <section id="about" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

            <motion.div
              style={{ y: heroY, opacity: heroOpacity }}
              initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative aspect-[4/5] overflow-hidden bg-slate-200"
            >
              <img
                alt="Tran Dang Anh Thi Portrait"
                className="w-full h-full object-cover transition-all duration-700"
                src="/avatar.jpg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#f8f7f6] via-transparent to-transparent"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col gap-8"
            >
              <h1 className={`${playfair.className} text-5xl md:text-7xl leading-[1.1] text-[#1A1A1A] uppercase tracking-tight`}>
                Tran Dang <br />
                <span className="italic text-[#d4af35] normal-case">Anh Thi</span>
              </h1>
              <h2 className="text-xl md:text-2xl font-medium tracking-widest uppercase text-slate-400 mt-4 mb-2">Software Developer & Test Engineer</h2>
              <p className="text-lg md:text-xl font-light leading-relaxed text-slate-600 max-w-xl">
                Experienced in software engineering, unit testing, and front-end development with strong coding & testing skills (JavaScript, HTML, CSS, React, Next.js, Unit Testing). Passionate about crafting innovative, reliable, and user-friendly digital applications. Student at FPT University Quy Nhon AI campus.
              </p>
              <div className="pt-4">
                <a href="#projects" onClick={(e) => scrollTo('projects', e)} className="inline-flex items-center gap-4 group cursor-pointer">
                  <span className="text-sm uppercase tracking-widest font-bold text-slate-900 group-hover:text-[#d4af35] transition-colors">View Selected Work</span>
                  <ArrowRight size={20} className="text-slate-900 group-hover:text-[#d4af35] transition-all group-hover:translate-x-2" />
                </a>
              </div>
            </motion.div>

          </div>
        </section>

        {/* Personal Insights Section */}
        <section id="insights" className="py-20 md:py-32 px-6 bg-[#f0eee9]/30 border-y border-[#d4af35]/10">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="text-center mb-20"
            >
              <h2 className={`${playfair.className} text-4xl md:text-5xl tracking-tight text-[#1A1A1A] mb-4`}>Personal Insights</h2>
              <div className="w-20 h-[1px] bg-[#d4af35] mx-auto mb-6"></div>
              <p className="text-slate-500 font-light max-w-lg mx-auto italic uppercase tracking-widest text-xs">Academic foundation & Personal philosophy</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-stretch">
              {/* Education Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="bg-white p-10 relative overflow-hidden group border border-transparent hover:border-[#d4af35]/30 transition-all duration-500 shadow-sm flex flex-col justify-between"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <GraduationCap size={80} className="text-[#d4af35]" />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-[#f8f7f6] flex items-center justify-center text-[#d4af35] mb-8 border border-[#d4af35]/20">
                    <GraduationCap size={24} />
                  </div>
                  <h3 className={`${playfair.className} text-2xl font-bold text-[#1A1A1A] mb-4`}>Education</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#d4af35] font-bold mb-1">Bachelor of Software Engineering</p>
                      <p className="text-slate-700 font-medium">FPT University Quy Nhon</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Academic Performance</p>
                      <div className="flex items-end gap-2">
                        <span className="text-3xl font-bold text-[#1A1A1A]">3.2</span>
                        <span className="text-slate-400 text-sm pb-1">/ 4.0 GPA</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Language & Certification Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-white p-10 relative overflow-hidden group border border-transparent hover:border-[#d4af35]/30 transition-all duration-500 shadow-sm flex flex-col justify-between"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Award size={80} className="text-[#d4af35]" />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-[#f8f7f6] flex items-center justify-center text-[#d4af35] mb-8 border border-[#d4af35]/20">
                    <Award size={24} />
                  </div>
                  <h3 className={`${playfair.className} text-2xl font-bold text-[#1A1A1A] mb-4`}>Languages & Certs</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#d4af35] font-bold mb-1">International Certificate</p>
                      <p className="text-slate-700 font-medium">TOEIC Listening & Reading</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">English Proficiency</p>
                      <div className="flex items-end gap-2">
                        <span className="text-3xl font-bold text-[#1A1A1A]">600</span>
                        <span className="text-slate-400 text-sm pb-1">/ 990 Score</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Personality Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="bg-white p-10 relative overflow-hidden group border border-transparent hover:border-[#d4af35]/30 transition-all duration-500 shadow-sm flex flex-col justify-between"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <User size={80} className="text-[#d4af35]" />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-[#f8f7f6] flex items-center justify-center text-[#d4af35] mb-8 border border-[#d4af35]/20">
                    <User size={24} />
                  </div>
                  <h3 className={`${playfair.className} text-2xl font-bold text-[#1A1A1A] mb-4`}>Personality</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {["Analytical", "Creative", "Resilient", "Self-taught"].map((trait) => (
                      <span key={trait} className="px-3 py-1 bg-[#f8f7f6] text-[#d4af35] text-[10px] uppercase tracking-widest font-bold border border-[#d4af35]/10">
                        {trait}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-slate-500 font-light italic leading-relaxed">
                    "Bridging the gap between aesthetic design and functional technology with a user-centric mindset."
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills & Capabilities Section */}
        <section id="skills" className="py-20 md:py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="text-center mb-20"
            >
              <h2 className={`${playfair.className} text-4xl md:text-5xl tracking-tight text-[#1A1A1A] mb-4`}>Skills & Expertise</h2>
              <div className="w-20 h-[1px] bg-[#d4af35] mx-auto mb-6"></div>
              <p className="text-slate-500 font-light max-w-lg mx-auto italic uppercase tracking-widest text-xs">Core competencies across engineering & design</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  category: "Software Testing & QA",
                  icon: <CheckCircle2 size={24} className="text-[#d4af35]" />,
                  description: "Ensuring application quality, reliability, and precision through structured testing.",
                  skills: ["Unit Testing", "Test Case Design", "Test Data Prep", "Scenario Planning", "Quality Assurance"]
                },
                {
                  category: "Frontend Development",
                  icon: <Code2 size={24} className="text-[#d4af35]" />,
                  description: "Building responsive, modern, and high-performance user interfaces.",
                  skills: ["React", "Next.js", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 & CSS3", "TypeScript"]
                },
                {
                  category: "AI Tools",
                  icon: <Brain size={24} className="text-[#d4af35]" />,
                  description: "Leveraging generative AI models and AI workflow automation to enhance productivity.",
                  skills: ["Generative AI", "AI Prompting", "AI Workflows", "Automation", "Gemini API"]
                }
              ].map((skillGroup, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                  className="bg-white p-8 border border-slate-100 hover:border-[#d4af35]/40 transition-all duration-500 shadow-sm flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 bg-[#f8f7f6] flex items-center justify-center mb-6 border border-[#d4af35]/20 group-hover:scale-110 transition-transform duration-300">
                      {skillGroup.icon}
                    </div>
                    <h3 className={`${playfair.className} text-xl font-bold text-[#1A1A1A] mb-3`}>{skillGroup.category}</h3>
                    <p className="text-xs text-slate-500 font-light mb-6 leading-relaxed">{skillGroup.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.skills.map((skill, i) => (
                        <span key={i} className="px-3 py-1 bg-[#f8f7f6] text-[#1A1A1A] text-xs font-medium border border-slate-200/60 hover:border-[#d4af35] hover:text-[#d4af35] transition-colors">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-20 md:py-32 bg-white/30 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className={`${playfair.className} text-3xl md:text-4xl mb-16 text-center italic tracking-tight text-[#1A1A1A]`}
            >
              Professional Journey
            </motion.h2>

            <div className="space-y-16">
              {[
                {
                  role: "Unit Test Engineer",
                  company: "FPT Software (fptsoftware)",
                  date: "May 2026 – August 2026",
                  points: [
                    "• Researched system designs and planned comprehensive test scenarios.",
                    "• Designed and executed standardized unit test cases, preparing test data to enhance overall software quality."
                  ]
                },
                {
                  role: "AI Tools & Prompt Engineering",
                  company: "Self-taught",
                  date: "2025 — Present",
                  points: [
                    "• Researching and applying generative AI tools into software development workflows.",
                    "• Crafting optimized AI prompts to automate tasks and streamline project delivery."
                  ]
                },
                {
                  role: "Software Engineer",
                  company: "FPT University",
                  date: "2023 — 2027",
                  points: [
                    "• Pursuing Software Engineer degree.",
                    "• Critical Thinking - Coursera (2024-present)."
                  ]
                }
              ].map((job, idx) => (
                <motion.div
                  key={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUpVariant}
                  className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-12"
                >
                  <div className="text-sm uppercase tracking-widest text-[#d4af35] font-bold">{job.date}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#1A1A1A]">{job.role}</h3>
                    <p className={`${playfair.className} italic text-lg mb-4 text-slate-500`}>{job.company}</p>
                    <ul className="space-y-3 text-slate-600 font-light leading-relaxed">
                      {job.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects grid */}
        <section id="projects" className="py-20 md:py-32 px-6">
          <div className="max-w-7xl mx-auto">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="flex justify-between items-end mb-16"
            >
              <h2 className={`${playfair.className} text-4xl md:text-5xl tracking-tight text-[#1A1A1A]`}>Featured Projects</h2>
              <p className="hidden md:block text-slate-400 max-w-xs text-right text-sm uppercase tracking-widest italic">
                Selected works from 2020-2024
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "AI Dictionary App",
                  role: "Full-Stack Developer",
                  link: "https://github.com/gray8493/ai-dictionary",
                  description: "An AI-powered English learning web application using Google Gemini AI and Supabase.",
                  contributions: [
                    "Integrated Google Gemini AI for smart vocabulary extraction, generation, and personalized quizzes.",
                    "Designed a modern full-stack architecture using Next.js, React, and Tailwind CSS.",
                    "Managed real-time database, user profiles, and authentication via Supabase."
                  ]
                },
                {
                  title: "Cafe Management System",
                  role: "Backend / Integration Developer",
                  link: "https://github.com/gray8493/cafe_app_v3",
                  description: "A smart management application for cafes equipped with facial recognition capabilities for automated customer tracking.",
                  contributions: [
                    "Built a highly structured and scalable backend architecture using Java Spring Boot.",
                    "Implemented and integrated the Face++ API via a Python computer vision client.",
                    "Configured backend business logic and database environments."
                  ]
                },
                {
                  title: "Redhope v1",
                  role: "Software Developer",
                  link: "https://github.com/gray8493/redhope_v1",
                  description: "A digital web project focusing on content delivery and interactive user experiences.",
                  contributions: [
                    "Engineered and maintained core application architecture.",
                    "Developed and integrated interactive front-end components.",
                    "Managed version control and deployment pipelines through GitHub."
                  ]
                }
              ].map((project, idx) => (
                <motion.a
                  key={idx}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: idx * 0.15 }}
                  className="group relative flex flex-col p-8 sm:p-10 bg-white border border-[#d4af35]/20 transition-all duration-500 hover:border-[#d4af35] hover:shadow-[0_10px_40px_-15px_rgba(212,175,53,0.15)] cursor-pointer"
                >
                  <div className="mb-6">
                    <h3 className={`${playfair.className} text-2xl font-bold text-[#1A1A1A] mb-2 leading-tight group-hover:text-[#d4af35] transition-colors flex items-center gap-2`}>
                      {project.title}
                      <span className="opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                        <ExternalLink size={18} />
                      </span>
                    </h3>
                    <div className="text-xs uppercase tracking-widest text-[#d4af35] font-bold">{project.role}</div>
                  </div>

                  <p className="text-slate-500 font-light text-sm mb-8 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-auto">
                    <h4 className="text-xs uppercase tracking-widest text-slate-900 font-bold mb-4 border-b border-slate-100 pb-2">My Contributions</h4>
                    <ul className="space-y-3">
                      {project.contributions.map((item, i) => (
                        <li key={i} className="text-sm font-light text-slate-600 flex items-start gap-3">
                          <span className="text-[#d4af35] mt-[2px] opacity-70">❖</span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="py-20 md:py-32 px-6 border-t border-[#d4af35]/10">
          <div className="max-w-2xl mx-auto text-center">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
            >
              <h2 className={`${playfair.className} text-4xl md:text-5xl mb-6 text-[#1A1A1A]`}>Let&apos;s Connect</h2>
              <p className="text-slate-500 mb-8 font-light max-w-md mx-auto">Available for select freelance projects and collaborations.</p>

              <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12 text-sm text-slate-600 font-medium">
                <a href="tel:0837474615" className="flex items-center gap-3 hover:text-[#d4af35] transition-colors"><div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#d4af35]"><Phone size={16} /></div> 0837474615</a>
                <a href="mailto:at06012005@gmail.com" className="flex items-center gap-3 hover:text-[#d4af35] transition-colors"><div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#d4af35]"><Mail size={16} /></div> at06012005@gmail.com</a>
                <span className="flex items-center gap-3"><div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#d4af35]"><MapPin size={16} /></div> Quy Nhon & Dong Gia Lai, Vietnam</span>
              </div>
            </motion.div>

            <motion.form
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="space-y-8 text-left"
              onSubmit={e => e.preventDefault()}
            >
              <div className="relative">
                <input
                  type="text"
                  className="w-full bg-transparent border-0 border-b border-slate-300 py-4 px-0 focus:ring-0 focus:border-[#d4af35] transition-colors text-[#1A1A1A] outline-none"
                  placeholder="Full Name"
                />
              </div>
              <div className="relative">
                <input
                  type="email"
                  className="w-full bg-transparent border-0 border-b border-slate-300 py-4 px-0 focus:ring-0 focus:border-[#d4af35] transition-colors text-[#1A1A1A] outline-none"
                  placeholder="Email Address"
                />
              </div>
              <div className="relative">
                <textarea
                  rows={4}
                  className="w-full bg-transparent border-0 border-b border-slate-300 py-4 px-0 focus:ring-0 focus:border-[#d4af35] transition-colors text-[#1A1A1A] outline-none resize-none"
                  placeholder="Your Message"
                ></textarea>
              </div>
              <div className="flex justify-center pt-8">
                <button type="submit" className="border border-[#d4af35] px-12 py-4 text-sm uppercase tracking-[0.3em] font-bold text-slate-900 hover:bg-[#d4af35] hover:text-white transition-all duration-500">
                  Get In Touch
                </button>
              </div>
            </motion.form>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-[#d4af35]/5">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-10">

          <div className="flex gap-8">
            <a href="#" className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:border-[#d4af35] hover:text-[#d4af35] text-slate-500 transition-all group">
              <Share2 size={20} strokeWidth={1.5} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:border-[#d4af35] hover:text-[#d4af35] text-slate-500 transition-all group">
              <Camera size={20} strokeWidth={1.5} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:border-[#d4af35] hover:text-[#d4af35] text-slate-500 transition-all group">
              <Terminal size={20} strokeWidth={1.5} />
            </a>
          </div>

          <div className="text-center">
            <p className="text-xs uppercase tracking-widest text-slate-400 font-medium">
              © {new Date().getFullYear()} Tran Dang Anh Thi — Designed with precision
            </p>
          </div>

        </div>
      </footer>

      {/* Basic Smooth Scroll Fallback */}
      <style dangerouslySetInnerHTML={{
        __html: `
        /* Add smooth scrolling */
        html { scroll-behavior: smooth; }
      `}} />

    </div>
  );
}
