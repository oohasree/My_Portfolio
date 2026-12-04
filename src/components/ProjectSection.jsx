import React from "react";
import ProjectCard from "./ProjectCard"

function ProjectsSection() {
    return (
        <section id="projects" className="py-20 bg-background text-foreground">
            <div className="max-w-6xl mx-auto sm:px-0 md:px-0 lg:px-0">
                {/* Single Heading at Top */}
                <h2 className="text-4xl font-bold mb-16 text-start">Projects</h2>

                {/* All projects below */}
                <div className="space-y-20">
                    <ProjectCard
                        project={{
                            title: "YouTube Clone",
                            year: "2025",
                            description:
                                "A full-stack video streaming platform featuring user authentication, video upload, playback, likes, comments, and channel subscriptions.",
                            images: [
                                "/assets/yt 1.png",
                                "/assets/yt 2.png",
                                "/assets/yt 3.png",
                                "/assets/yt 4.png",
                                "/assets/yt 5.png",
                                "/assets/yt 6.png",
                                "/assets/yt 7.png",
                                "/assets/yt 8.png",
                            ],
                            techStack: [
                                "MERN",
                                "React.js",
                                "Node.js",
                                "Express.js",
                                "MongoDB",
                                "JWT",
                                "Cloudinary",
                            ],
                            features: [
                                "Engineered a video streaming platform with authentication, video upload, playback, likes, comments, and subscriptions.",
                                "Secured user authentication via JWT and enabled scalable video storage with Cloudinary.",
                                "Implemented RESTful APIs and designed responsive UI, enhancing cross-device accessibility.",
                            ],
                            // TODO: Replace with your actual Live URL
                            liveUrl: "#",
                            githubUrl: "https://github.com/oohasree/YouTube-Clone",
                        }}
                    />

                    <ProjectCard
                        project={{
                            title: "My Portfolio",
                            year: "2025",
                            description:
                                "A modern, responsive developer portfolio built with React and Tailwind CSS featuring a dynamic project showcase and smooth scroll animations.",
                            images: [],
                            techStack: [
                                "React",
                                "Tailwind CSS",
                                "JavaScript",
                                "GSAP",
                                "Framer Motion",
                            ],
                            features: [
                                "Designed and built a modern, responsive portfolio using React and Tailwind CSS with a dynamic project showcase.",
                                "Implemented smooth animations and modern UX using GSAP and Framer Motion with reusable motion components.",
                            ],
                            // TODO: Replace with your actual Live URL
                            liveUrl: "#",
                            githubUrl: "https://github.com/oohasree/My_Portfolio",
                        }}
                    />

                    <ProjectCard
                        project={{
                            title: "ShoppyGlobe E-commerce Platform",
                            year: "2025",
                            description:
                                "A scalable e-commerce web application with product catalog, filtering, cart, checkout features, and Stripe payment integration.",
                            images: [
                                "/assets/shoppy 1.png",
                                "/assets/shoppy 2.png",
                                "/assets/shoppy 3.png",
                            ],
                            techStack: [
                                "React",
                                "Redux",
                                "Axios",
                                "REST API",
                                "Stripe API",
                            ],
                            features: [
                                "Developed scalable e-commerce web app with product catalog, filtering, cart, and checkout features.",
                                "Integrated Stripe API for secure payments and Redux for efficient state management.",
                                "Increased loading speed by 25% through lazy loading and optimized database indexing.",
                            ],
                            // TODO: Replace with your actual Live URL
                            liveUrl: "#",
                            githubUrl: "https://github.com/oohasree/ShoppyGlobe-FullStack-",
                        }}
                    />

                    <ProjectCard
                        project={{
                            title: "Online Library System",
                            year: "2025",
                            description:
                                "An online library system featuring book catalog browsing, category filtering, and real-time search in a responsive interface.",
                            images: [
                                "/assets/library 2.png",
                                "/assets/library 3.png",
                                "/assets/library 4.png",
                                "/assets/library 5.png",
                            ],
                            techStack: [
                                "React",
                                "Tailwind CSS",
                                "JavaScript",
                            ],
                            features: [
                                "Designed an online library system with book catalog browsing and category search functionality.",
                                "Implemented real-time search and responsive UI for seamless user experience.",
                            ],
                            // TODO: Replace with your actual Live URL
                            liveUrl: "#",
                            githubUrl: "https://github.com/oohasree/Online-library-system",
                        }}
                    />
                </div>
            </div>
        </section>
    );
}

export default ProjectsSection;
