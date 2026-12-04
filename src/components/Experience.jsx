import React, { useEffect, useRef } from "react";
import { motion as Motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        id: 0,
        img: "/assets/udrcraft.png",
        initials: "UC",
        role: "Full Stack Intern",
        company: "UdrCrafts",
        date: "08/2025 – Present · Remote",
        points: [
            "Developed a MERN-based e-commerce site from scratch with search filters, secure auth, and payment integration; boosted performance by 25%.",
            "Built admin dashboard for product management and customer tracking to improve analytics and business operations.",
        ],
        skills: [
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "RESTful APIs",
            "Authentication & Authorization",
            "Payment Integration",
        ],
    },
    {
        id: 1,
        img: "/assets/genpect.png",
        initials: "GP",
        role: "Process Associate",
        company: "Genpact",
        date: "10/2023 – 05/2025 · On-site",
        points: [
            "Manage day-to-day operations including issue resolution in line with SOPs and SLAs.",
            "Demonstrate strong problem-solving, communication, and adaptability across multiple process areas such as FA and IT.",
        ],
        skills: [
            "Operations",
            "SOPs & SLAs",
            "Problem Solving",
            "Communication",
            "Adaptability",
        ],
    },
    {
        id: 2,
        img: "/assets/real page.png",
        initials: "RP",
        role: "Speech Analyst",
        company: "RealPage",
        date: "08/2020 – 06/2023 · Remote",
        points: [
            "Analyze customer interactions (calls/chats) to evaluate speech quality, compliance, and communication effectiveness, providing actionable feedback for improvement.",
            "Identify trends, gaps, and training needs through speech data analysis to enhance customer experience and meet quality standards.",
        ],
        skills: [
            "Speech Data Analysis",
            "Quality Assurance",
            "Compliance",
            "Communication",
            "Trend Analysis",
        ],
    },
];

const Experience = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const targets = sectionRef.current.querySelectorAll(".gsap-reveal");

        gsap.fromTo(
            targets,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none none",
                },
            }
        );
    }, []);

    return (
        <section
            id="experience"
            ref={sectionRef}
            className="py-20 bg-background text-foreground transition-colors duration-300"
        >
            <div className="max-w-6xl mx-auto">
                {/* Title */}
                <div className="text-center mb-16 gsap-reveal">
                    <h2 className="text-4xl font-bold">EXPERIENCE</h2>
                    <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
                    <p className="text-gray-500 dark:text-gray-400 mt-4 text-lg font-semibold">
                        A collection of my work experience and the roles I have taken
                    </p>
                </div>

                {/* Timeline */}
                <div className="space-y-12">
                    {experiences.map((exp) => (
                        <Motion.div
                            key={exp.id}
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 200 }}
                            className="gsap-reveal border border-gray-300 dark:border-gray-600 rounded-xl p-6 md:p-8 shadow-md bg-white dark:bg-gray-900"
                        >
                            {/* Header */}
                            <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-6">
                                {/* Logo / Initials */}
                                <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-300 dark:border-gray-500 bg-[#8245ec]/10 text-[#8245ec] flex items-center justify-center flex-shrink-0 font-bold text-xl">
                                    {exp.img ? (
                                        <img
                                            src={exp.img}
                                            alt={`${exp.company} logo`}
                                            className="w-full h-full object-contain p-1 bg-white"
                                        />
                                    ) : (
                                        <span>{exp.initials}</span>
                                    )}
                                </div>

                                {/* Details */}
                                <div className="flex flex-col mt-4 sm:mt-0 text-center sm:text-left">
                                    <h3 className="text-2xl font-semibold text-foreground">
                                        {exp.role}
                                    </h3>
                                    <span className="text-sm text-gray-500 dark:text-gray-400">{exp.company}</span>
                                    <span className="text-sm text-gray-500 mt-1">{exp.date}</span>
                                </div>
                            </div>

                            {/* Description */}
                            <ul className="mt-4 list-disc pl-5 space-y-2 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                                {exp.points.map((point, idx) => (
                                    <li key={idx}>{point}</li>
                                ))}
                            </ul>

                            {/* Skills */}
                            <div className="mt-4">
                                <h5 className="font-medium text-foreground mb-2">Skills:</h5>
                                <ul className="flex flex-wrap gap-2">
                                    {exp.skills.map((skill, i) => (
                                        <li
                                            key={i}
                                            className="px-3 py-1 text-sm border border-gray-400 dark:border-gray-600 bg-[#8245ec] text-white rounded-md"
                                        >
                                            {skill}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
