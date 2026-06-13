import { motion } from 'framer-motion';
import { FaDownload, FaFilePdf } from 'react-icons/fa';

const MotionDiv = motion.div;

const Resume = () => {
    return (
        <section id="resume" className="bg-[#f8f6f3] pt-1 pb-10 text-[#1a1a1a] md:pt-2 md:pb-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <MotionDiv
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-15"
                >
                    
                    <h2 className="mb-4 text-3xl font-bold md:text-4xl">Download My Resume</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Software Developer | AI/ML Engineer with experience in LLM applications, RAG, MLOps, computer vision, APIs, and full-stack AI systems.
                    </p>
                </MotionDiv>

                <MotionDiv
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="max-w-3xl mx-auto"
                >
                    <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-lg transition-colors duration-300 hover:border-accent/50 md:p-12">
                        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-accent/10 rounded-full blur-[80px] group-hover:bg-accent/20 transition-all duration-500"></div>

                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform duration-300">
                                <FaFilePdf size={40} />
                            </div>

                            <h3 className="mb-3 text-2xl font-bold md:text-3xl">Pradeep Somannavar - Resume</h3>

                            <p className="text-gray-500 mb-8 max-w-lg mx-auto">
                                Includes technical skills, VRIF AI/ML internship, BE CSE education, certifications, and project experience.
                            </p>

                            <a
                                href="/resume.pdf"
                                download="Pradeep_Somannavar_Resume.pdf"
                                className="inline-flex items-center justify-center space-x-2 rounded-full bg-accent px-7 py-4 text-base font-medium text-white shadow-[0_4px_14px_0_rgba(139,94,74,0.39)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#6d4738] sm:px-8 sm:text-lg"
                            >
                                <FaDownload />
                                <span>Download PDF</span>
                            </a>

                            <div className="mt-6 text-sm text-gray-400">
                                <span className="inline-flex items-center">
                                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                                    Last updated: June 2026
                                </span>
                            </div>
                        </div>
                    </div>
                </MotionDiv>
            </div>
        </section>
    );
};

export default Resume;
