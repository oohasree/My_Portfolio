import { useRef, useEffect } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import FloatingIcons from "./FloatingIcons";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "../data/profile";

gsap.registerPlugin(ScrollTrigger);

function About() {
    const aboutRef = useRef(null);

    useEffect(function () {
        var tl = gsap.timeline({
            scrollTrigger: {
                trigger: aboutRef.current,
                start: "top 80%",
                toggleActions: "play none none none",
            }
        });

        tl.fromTo(aboutRef.current.querySelectorAll(".reveal"),
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out" }
        );

    }, []);

    const socialLinks = [
        { href: profile.githubUrl, label: "GitHub", icon: <FaGithub /> },
        { href: profile.linkedinUrl, label: "LinkedIn", icon: <FaLinkedin className="text-blue-600 dark:text-blue-400" /> },
        { href: profile.gmailUrl, label: "Gmail", icon: <FaEnvelope className="text-red-500 dark:text-red-400" /> },
    ];

    return (
        <section ref={aboutRef} id="about" className="py-20 bg-background text-foreground transition-colors duration-300">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16 md:gap-20">

                {/* Left Section */}
                <div className="md:w-full space-y-6">
                    <h2 className="reveal text-4xl font-bold">Hi, I&apos;m {profile.name} 👋</h2>
                    <p className="reveal text-lg text-primary font-semibold">{profile.role}</p>

                    <div className="reveal flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-400 text-sm">
                        <div className="flex items-center gap-2">
                            <FaEnvelope className="text-base text-foreground" />
                            <a href={`mailto:${profile.email}`} className="hover:underline break-all">
                                {profile.email}
                            </a>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaPhoneAlt className="text-sm text-foreground" />
                            <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`} className="hover:underline">
                                {profile.phone}
                            </a>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaMapMarkerAlt className="text-base text-red-500" />
                            <span>{profile.location}</span>
                        </div>
                    </div>

                    <p className="reveal text-base leading-relaxed text-gray-700 dark:text-gray-300">
                        {profile.summary}
                    </p>

                    <div className="reveal flex flex-wrap items-center gap-4 mt-4">
                        <a
                            href={profile.resumeUrl}
                            download
                            className="px-4 py-2 bg-primary text-black dark:text-white rounded-lg border border-gray-400 shadow-md text-sm sm:text-base flex items-center gap-2 transition duration-300 hover:bg-white hover:text-black dark:hover:bg-gray-100 dark:hover:text-black"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                className="transition-transform duration-300">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            Resume
                        </a>

                        <div className="flex gap-3 text-xl text-foreground">
                            {socialLinks.map(function (social) {
                                const isExternal = social.href.startsWith("http");
                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        aria-label={social.label}
                                        target={isExternal ? "_blank" : undefined}
                                        rel={isExternal ? "noopener noreferrer" : undefined}
                                        className="p-2 rounded-md border border-gray-400 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transform transition duration-300 ease-in-out hover:scale-110 hover:shadow-md"
                                    >
                                        <div className="transition-transform duration-300 ease-in-out">
                                            {social.icon}
                                        </div>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Right Section - Floating Icons */}
                <div className="reveal md:w-1/2 w-full flex justify-center sm:justify-start">
                    <FloatingIcons />
                </div>
            </div>
        </section>
    );
}

export default About;
