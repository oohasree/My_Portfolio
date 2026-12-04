import { useEffect, useRef } from "react";
import {
    FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap,
    FaGitAlt, FaGithub, FaNodeJs, FaPython, FaLock,
    FaBrain, FaUsers, FaComments, FaLightbulb, FaSyncAlt,
    FaUserTie, FaMobileAlt, FaCubes
} from "react-icons/fa";

import {
    SiTailwindcss, SiMysql, SiMongodb,
    SiVercel, SiExpress, SiNextdotjs,
    SiRedux, SiPostman, SiJsonwebtokens
} from "react-icons/si";

import { MdApi, MdArchitecture } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Custom Render Icon
function RenderIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 21 21"
            fill="currentColor"
            className="w-8 h-8 text-black dark:text-white"
        >
            <path d="M15.6491 0.00582604C12.9679 -0.120371 10.7133 1.81847 10.3286 4.373C10.3134 4.49154 10.2905 4.60627 10.2715 4.72099C9.67356 7.90268 6.88955 10.3119 3.5457 10.3119C2.35364 10.3119 1.23395 10.006 0.258977 9.47058C0.140914 9.40557 0 9.4897 0 9.62354V10.3081V20.6218H10.2677V12.8894C10.2677 11.4668 11.4178 10.3119 12.8346 10.3119H15.4015C18.3074 10.3119 20.6458 7.89121 20.5315 4.94662C20.4287 2.29649 18.2884 0.132023 15.6491 0.00582604Z" />
        </svg>
    );
}

function Skills() {
    const sectionRef = useRef(null);

    // Frontend Skills
    const frontendSkills = [
        { icon: FaPython, label: "Python", className: "text-[#3776AB]" },
        { icon: FaHtml5, label: "HTML", className: "text-[#E34F26]" },
        { icon: FaCss3Alt, label: "CSS", className: "text-[#1572B6]" },
        { icon: FaJs, label: "JavaScript", className: "text-[#F7DF1E]" },
        { icon: FaReact, label: "React.js", className: "text-[#61DBFB]" },
        { icon: SiNextdotjs, label: "Next.js", className: "text-black dark:text-white" },
        { icon: SiRedux, label: "Redux", className: "text-[#764ABC]" },
        { icon: SiTailwindcss, label: "Tailwind CSS", className: "text-[#38BDF8]" },
        { icon: FaBootstrap, label: "Bootstrap", className: "text-[#7952B3]" },
        { icon: FaMobileAlt, label: "Responsive Design", className: "text-[#10B981]" },
        { icon: FaBrain, label: "AI", className: "text-[#EC4899]" },
    ];

    // Backend Skills
    const backendSkills = [
        { icon: FaNodeJs, label: "Node.js", className: "text-[#68A063]" },
        { icon: SiExpress, label: "Express.js", className: "text-[#999999]" },
        { icon: MdApi, label: "RESTful APIs", className: "text-[#4FC3F7]" },
        { icon: FaLock, label: "Authentication & Authorization", className: "text-[#F59E0B]" },
        { icon: SiJsonwebtokens, label: "JWT", className: "text-[#D63AFF]" },
        { icon: MdArchitecture, label: "MVC Architecture", className: "text-[#6366F1]" },
        { icon: FaBrain, label: "AI Integration", className: "text-[#EC4899]" },
    ];

    // Cloud, Tools & Databases
    const toolsAndDatabases = [
        { icon: FaGitAlt, label: "Git", className: "text-[#F1502F]" },
        { icon: FaGithub, label: "GitHub", className: "text-black dark:text-white" },
        { icon: SiPostman, label: "Postman", className: "text-[#FF6C37]" },
        { icon: SiVercel, label: "Vercel", className: "text-black dark:text-white" },
        { icon: RenderIcon, label: "Render", isCustom: true },
        { icon: SiMongodb, label: "MongoDB", className: "text-[#4DB33D]" },
        { icon: SiMysql, label: "MySQL", className: "text-[#00758F]" },
    ];

    // Soft Skills
    const softSkills = [
        { icon: FaLightbulb, label: "Problem Solving", className: "text-[#F59E0B]" },
        { icon: FaComments, label: "Communication", className: "text-[#38BDF8]" },
        { icon: FaUsers, label: "Teamwork", className: "text-[#22C55E]" },
        { icon: FaSyncAlt, label: "Adaptability", className: "text-[#A855F7]" },
        { icon: FaUserTie, label: "Leadership", className: "text-[#3B82F6]" },
    ];

    // AI & Blockchain
    const aiAndBlockchain = [
        { icon: FaBrain, label: "AI/ML Model Integration", className: "text-[#EC4899]" },
        { icon: FaCubes, label: "Blockchain-based dApps", className: "text-[#6366F1]" },
    ];

    useEffect(function () {
        const sections = sectionRef.current.querySelectorAll(".skill-block");

        sections.forEach(function (block, index) {
            gsap.fromTo(
                block,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    ease: "power3.out",
                    delay: index * 0.1,
                    scrollTrigger: {
                        trigger: block,
                        start: "top 80%",
                        toggleActions: "play none none none",
                    },
                }
            );
        });
    }, []);

    return (
        <section id="skills" ref={sectionRef} className="py-8">
            <div className="max-w-6xl mx-auto space-y-16 md:px-0">
                {/* Header */}
                <div className="skill-block">
                    <h2 className="text-3xl font-bold mb-2">My Skills</h2>
                    <p className="text-gray-500 dark:text-gray-400 text-lg">
                        Technologies, tools, and strengths I&apos;ve developed through my projects and experience
                    </p>
                </div>

                {/* Skill Groups */}
                {[
                    ["Frontend", frontendSkills],
                    ["Backend", backendSkills],
                    ["Cloud, Tools & Databases", toolsAndDatabases],
                    ["Soft Skills", softSkills],
                    ["AI & Blockchain", aiAndBlockchain],
                ].map(function ([title, skillList]) {
                    return (
                        <div key={title} className="skill-block">
                            <h3 className="text-2xl font-semibold mb-4">{title}</h3>
                            <div className="flex flex-wrap gap-6">
                                {skillList.map(function (item) {
                                    return (
                                        <div key={item.label} className="flex flex-col items-center">
                                            <div
                                                className={`w-16 h-16 rounded-full bg-[#f9f9f9] dark:bg-[#1a1a1a] flex items-center justify-center text-4xl transform transition duration-300 ease-in-out hover:scale-110 hover:shadow-[0_0_12px_rgba(34,197,94,0.4)]`}
                                            >
                                                {item.isCustom ? <item.icon /> : <item.icon className={item.className} />}
                                            </div>
                                            <span className="mt-2 text-sm text-gray-600 dark:text-gray-300 font-medium">
                                                {item.label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default Skills;
