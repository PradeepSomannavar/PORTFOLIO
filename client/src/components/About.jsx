import { useState } from 'react';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const About = () => {
    const [activeTab, setActiveTab] = useState('skills');

    return (
        <section id="about" className="bg-[#f8f6f3] pt-1 pb-10 text-[#1a1a1a] md:pt-2 md:pb-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-stretch gap-8 md:flex-row md:gap-6">
                    <div className="w-full max-w-sm md:w-[300px] lg:w-[330px] md:max-w-none mx-auto md:mx-0 shrink-0">
                        <div className="relative h-[340px] overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-lg sm:h-[390px] md:h-[430px]">
                            <img
                                src="/images/about.jpeg"
                                alt="About Pradeep"
                                className="w-full h-full object-cover object-top transition-all duration-500"
                            />
                        </div>
                    </div>

                    <div className="w-full max-w-3xl">
                        <p className="text-accent font-semibold mb-3">About Me</p>
                        <h2 className="mb-6 text-3xl font-bold md:text-4xl">AI/ML Engineer & Software Developer</h2>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            I am a BE Computer Science graduate from SG Balekundri Institute of Technology, Belagavi, currently working as a Software Developer | AI/ML Engineer. I build practical AI systems across LLM applications, RAG, multi-agent workflows, computer vision, MLOps, APIs, and full-stack AI tools.
                        </p>

                        <div className="mb-8 flex flex-wrap gap-x-4 gap-y-2 border-b border-gray-200 pb-2">
                            {['skills', 'experience', 'education', 'certifications'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`relative pb-2 text-base font-semibold capitalize transition-colors duration-300 sm:text-lg ${activeTab === tab ? 'text-accent' : 'text-accent/60 hover:text-accent'}`}
                                >
                                    {tab}
                                    {activeTab === tab && (
                                        <MotionDiv
                                            layoutId="activeTab"
                                            className="absolute bottom-0 left-0 w-full h-0.5 bg-accent"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>

                        <div className="min-h-[260px]">
                            {activeTab === 'skills' && (
                                <MotionDiv initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-8">
                                    <InfoBlock title="Languages" text="Python, SQL, Java, JavaScript" />
                                    <InfoBlock title="AI / ML / LLM" text="LangChain, LangGraph, PyTorch, Scikit-Learn, FAISS, RAG, QLoRA, Word2Vec" />
                                    <InfoBlock title="Backend & Apps" text="FastAPI, Flask, Streamlit, REST APIs, React, Node.js" />
                                    <InfoBlock title="Cloud & Tools" text="AWS EC2, S3, CloudFront, GitHub Actions, Git, Postman" />
                                </MotionDiv>
                            )}

                            {activeTab === 'experience' && (
                                <MotionDiv initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                                    <TimelineItem
                                        title="Software Developer | AI/ML Engineer"
                                        date="Current"
                                        points={[
                                            'Building software and applied AI/ML systems',
                                            'Working across backend APIs, AI features, ML workflows, and full-stack delivery',
                                        ]}
                                    />
                                    <TimelineItem
                                        title="AIML Intern - VRIF"
                                        date="Aug 2025 - May 2026"
                                        points={[
                                            'Completed a one-year AI/ML internship',
                                            'Worked on LLM applications, ML pipelines, computer vision, and full-stack AI systems',
                                        ]}
                                    />
                                </MotionDiv>
                            )}

                            {activeTab === 'education' && (
                                <MotionDiv initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                                    <div>
                                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-1 gap-2">
                                            <h3 className="text-accent font-semibold">B.E. in Computer Science & Engineering</h3>
                                            <span className="text-gray-400 text-sm">CGPA: 8.8</span>
                                        </div>
                                        <p className="text-gray-400 text-sm">SG Balekundri Institute of Technology, Belagavi (VTU)</p>
                                    </div>
                                </MotionDiv>
                            )}

                            {activeTab === 'certifications' && (
                                <MotionDiv initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                                    <Cert title="Oracle Certified AI Foundations Associate" source="Oracle University, 2025" />
                                    <Cert title="AI and Machine Learning" source="Analytics Vidhya, 2025" />
                                    <Cert title="Python Programming" source="Cisco Networking Academy, 2025" />
                                    <Cert title="Deep Learning" source="CodeBasics, 2026" />
                                </MotionDiv>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const InfoBlock = ({ title, text }) => (
    <div>
        <div className="text-accent font-semibold mb-2">{title}</div>
        <div className="text-gray-400 text-sm leading-relaxed">{text}</div>
    </div>
);

const TimelineItem = ({ title, date, points }) => (
    <div>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-2">
            <h3 className="text-accent font-semibold">{title}</h3>
            <span className="text-gray-400 text-sm">{date}</span>
        </div>
        <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
            {points.map((point) => (
                <li key={point}>{point}</li>
            ))}
        </ul>
    </div>
);

const Cert = ({ title, source }) => (
    <div className="border-l-2 border-accent pl-4">
        <h3 className="text-accent font-semibold">{title}</h3>
        <p className="text-gray-400 text-sm">{source}</p>
    </div>
);

export default About;
