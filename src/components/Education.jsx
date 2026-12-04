import React, { useEffect, useRef } from "react";
import { motion as Motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const educationList = [
    {
        id: 0,
        degree: "B.Tech",
        institution: "GITAM University, Hyderabad",
        location: "Telangana",
        date: "2015 – 2019",
    },
];

function Education() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const targets = sectionRef.current.querySelectorAll(".edu-reveal");

        gsap.fromTo(
            targets,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.9,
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
            id="education"
            ref={sectionRef}
            className="py-16 bg-background text-foreground transition-colors duration-300"
        >
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 edu-reveal">
                    <h2 className="text-4xl font-bold">EDUCATION</h2>
                    <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
                    <p className="text-gray-500 dark:text-gray-400 mt-4 text-lg font-semibold">
                        Academic background and qualification
                    </p>
                </div>

                <div className="space-y-8">
                    {educationList.map((edu) => (
                        <Motion.div
                            key={edu.id}
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 200 }}
                            className="edu-reveal border border-gray-300 dark:border-gray-600 rounded-xl p-6 md:p-8 shadow-md bg-white dark:bg-gray-900"
                        >
                            <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-6">
                                <div className="w-16 h-16 rounded-lg border border-gray-300 dark:border-gray-500 bg-[#8245ec]/10 text-[#8245ec] flex items-center justify-center flex-shrink-0">
                                    <FaGraduationCap size={30} />
                                </div>

                                <div className="flex flex-col mt-4 sm:mt-0 text-center sm:text-left">
                                    <h3 className="text-2xl font-semibold text-foreground">
                                        {edu.degree}
                                    </h3>
                                    <span className="text-base text-gray-700 dark:text-gray-300 font-medium mt-1">
                                        {edu.institution}
                                    </span>
                                    <span className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        {edu.date} · {edu.location}
                                    </span>
                                </div>
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Education;
