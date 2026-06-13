import { useState } from 'react';

const accentColors = [
    '#5A4FCF',
    '#008B8B',
    '#E34234',
    '#228B22',
    '#B8860B',
    '#6B3FA0',
    '#C06C5E',
    '#2E86AB',
];

const Portfolio = () => {
    const projects = [
        {
            _id: '1',
            title: 'Philomathic Autonomous Multi-Agent Research Engine',
            description: 'Autonomous multi-agent research engine that gathers context, analyzes information, and generates structured insights through coordinated AI agents.',
            technologies: ['Python', 'LangChain', 'Multi-Agent', 'Streamlit'],
            demoLink: 'https://philomathic.streamlit.app/',
            repoLink: 'https://github.com/PradeepSomannavar/Philomathic-An-Autonomous-Multi-Agent-Research-Engine'
        },
        {
            _id: '2',
            title: 'CARSCANAI App',
            description: 'AI-powered car scanning application for vehicle inspection workflows, designed around damage analysis, diagnostic assistance, and practical automotive AI use cases.',
            technologies: ['Python', 'AI/ML', 'Computer Vision', 'App'],
            demoLink: 'https://github.com/PradeepSomannavar/CARSCANAI_APP',
            repoLink: 'https://github.com/PradeepSomannavar/CARSCANAI_APP'
        },
        {
            _id: '3',
            title: 'MedInfer',
            description: 'Medical inference project built around AI-assisted health analysis, clinical prediction ideas, and structured model-driven decision support workflows.',
            technologies: ['Python', 'Healthcare AI', 'Machine Learning', 'Inference'],
            demoLink: 'https://github.com/PradeepSomannavar/MedInfer',
            repoLink: 'https://github.com/PradeepSomannavar/MedInfer'
        },
        {
            _id: '4',
            title: 'AI-Powered Property Document Verifier',
            description: 'AI document verification project for property records, focused on extracting key information, validating document details, and supporting safer real-estate workflows.',
            technologies: ['AI/ML', 'Document AI', 'OCR', 'Verification'],
            demoLink: 'https://github.com/PradeepSomannavar/ai-powered-property-document-verifier',
            repoLink: 'https://github.com/PradeepSomannavar/ai-powered-property-document-verifier'
        },
        {
            _id: '5',
            title: 'NetFilterX-DPI',
            description: 'Multi-threaded deep packet inspection engine with real-time packet classification, TLS SNI analysis, and a React security policy dashboard.',
            technologies: ['JavaScript', 'Networking', 'Security', 'React'],
            demoLink: 'https://github.com/PradeepSomannavar/NetFilterX-DPI',
            repoLink: 'https://github.com/PradeepSomannavar/NetFilterX-DPI'
        },
        {
            _id: '6',
            title: 'CI/CD for Machine Learning',
            description: 'MLOps pipeline using GitHub Actions to train, validate, package, and deploy a drug classification model with a live ML interface.',
            technologies: ['MLOps', 'GitHub Actions', 'Hugging Face', 'Skops'],
            demoLink: 'https://github.com/PradeepSomannavar/CICD-for-MachineLearning',
            repoLink: 'https://github.com/PradeepSomannavar/CICD-for-MachineLearning'
        },
        {
            _id: '7',
            title: 'NetSentryML',
            description: 'Network security machine learning project focused on traffic analysis, anomaly detection concepts, and intelligent monitoring for suspicious activity.',
            technologies: ['Python', 'Cybersecurity', 'Machine Learning', 'Anomaly Detection'],
            demoLink: 'https://github.com/PradeepSomannavar/NetSentryML',
            repoLink: 'https://github.com/PradeepSomannavar/NetSentryML'
        },
        {
            _id: '8',
            title: 'Netflix Data Analysis & Recommendation',
            description: 'EDA and NLP-based recommendation workflow using content metadata, feature engineering, and similarity-based recommendation logic.',
            technologies: ['Python', 'NLP', 'Data Analysis', 'Recommendation'],
            demoLink: 'https://github.com/PradeepSomannavar/Netflix-Data-Analysis-and-Recommendation-System',
            repoLink: 'https://github.com/PradeepSomannavar/Netflix-Data-Analysis-and-Recommendation-System'
        },
        {
            _id: '9',
            title: 'DeepLearning',
            description: 'Deep learning practice repository with neural network experiments, model training workflows, and learning implementations for core DL concepts.',
            technologies: ['Python', 'Deep Learning', 'Neural Networks', 'Model Training'],
            demoLink: 'https://github.com/PradeepSomannavar/DeepLearning',
            repoLink: 'https://github.com/PradeepSomannavar/DeepLearning'
        },
        {
            _id: '10',
            title: 'NLP End-to-End Learning',
            description: 'End-to-end NLP learning repository covering text preprocessing, feature extraction, modeling, evaluation, and practical natural language processing workflows.',
            technologies: ['Python', 'NLP', 'Text Processing', 'Machine Learning'],
            demoLink: 'https://github.com/PradeepSomannavar/nlp-end-to-end-learning',
            repoLink: 'https://github.com/PradeepSomannavar/nlp-end-to-end-learning'
        },
        {
            _id: '11',
            title: 'QuickBlog',
            description: 'AI-powered blogging platform with content generation support, authentication-oriented structure, and a full-stack web app foundation for publishing workflows.',
            technologies: ['MERN', 'AI Integration', 'Auth', 'Blog Platform'],
            demoLink: 'https://github.com/PradeepSomannavar/QuickBlog',
            repoLink: 'https://github.com/PradeepSomannavar/QuickBlog'
        },
        {
            _id: '12',
            title: 'Car Damage Detection',
            description: 'Computer vision project for detecting and classifying damaged vehicle regions to support faster inspection and assessment workflows.',
            technologies: ['Python', 'Deep Learning', 'Computer Vision'],
            demoLink: 'https://github.com/PradeepSomannavar/CarDamageDetection',
            repoLink: 'https://github.com/PradeepSomannavar/CarDamageDetection'
        },
        {
            _id: '13',
            title: 'KakeWalk',
            description: 'Food and bakery-focused web project built around a clean product browsing experience, modern UI structure, and responsive customer-facing pages.',
            technologies: ['Web App', 'UI Design', 'Responsive', 'Frontend'],
            demoLink: 'https://github.com/PradeepSomannavar/KakeWalk',
            repoLink: 'https://github.com/PradeepSomannavar/KakeWalk'
        },
        {
            _id: '14',
            title: 'Clinic AI Landing Page',
            description: 'Modern landing page concept for an AI-powered clinic platform, focused on clean healthcare UI, service positioning, and responsive presentation.',
            technologies: ['React', 'UI Design', 'Healthcare', 'Landing Page'],
            demoLink: 'https://github.com/PradeepSomannavar/clinic-ai-landing-page',
            repoLink: 'https://github.com/PradeepSomannavar/clinic-ai-landing-page'
        },
        {
            _id: '15',
            title: 'Suraksha AI',
            description: 'Flood and landslide risk prediction system that converts environmental signals into interactive risk assessment dashboards.',
            technologies: ['Python', 'Streamlit', 'Predictive Analytics'],
            demoLink: 'https://github.com/PradeepSomannavar/Suraksha-ai',
            repoLink: 'https://github.com/PradeepSomannavar/Suraksha-ai'
        }
    ];

    const [visibleCount, setVisibleCount] = useState(4);
    const visibleProjects = projects.slice(0, visibleCount);
    const hasMoreProjects = visibleCount < projects.length;

    const handleViewMore = () => {
        setVisibleCount((current) => Math.min(current + 4, projects.length));
    };

    return (
        <section id="portfolio" className="bg-[#f8f6f3] pt-1 pb-10 text-[#1a1a1a] md:pt-2 md:pb-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="mb-4 text-center text-4xl font-bold md:text-5xl tracking-tight">My Work</h2>
                <p className="text-gray-500 text-center mb-12 md:mb-16">
                    Showing {visibleProjects.length} of {projects.length} projects
                </p>

                <div className="projects-container space-y-0">
                    {visibleProjects.map((project, index) => (
                        <article
                            key={project._id}
                            style={{ '--accent': accentColors[index % accentColors.length] }}
                            className="project-row grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 py-8 md:py-12 border-b border-gray-200 transition-all duration-400"
                        >
                            <div className="project-title">
                                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight leading-tight mb-4 md:mb-5 transition-colors duration-400">
                                    {project.title}
                                </h3>
                                <div className="flex gap-4 text-sm font-semibold uppercase tracking-wide">
                                    <a
                                        href={project.demoLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="border-b-2 border-[#1a1a1a] pb-0.5 transition-all duration-400"
                                    >
                                        {project.demoLink.includes('github.com') && !project.demoLink.includes('streamlit') ? 'Source' : 'Live Demo'}
                                    </a>
                                    {project.repoLink && project.demoLink !== project.repoLink && (
                                        <a
                                            href={project.repoLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="border-b-2 border-[#1a1a1a] pb-0.5 transition-all duration-400"
                                        >
                                            GitHub
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="project-details">
                                <p className="text-gray-500 mb-6 leading-relaxed transition-colors duration-400">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 border border-gray-300 rounded-full text-xs font-semibold text-gray-600 tracking-wide transition-all duration-400"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-12 flex justify-center">
                    {hasMoreProjects ? (
                        <button
                            type="button"
                            onClick={handleViewMore}
                            className="px-8 py-3 font-semibold text-[#1a1a1a] border-b-2 border-[#1a1a1a] uppercase text-sm tracking-wide transition-all duration-300 hover:opacity-60"
                        >
                            View More
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => setVisibleCount(4)}
                            className="px-8 py-3 font-semibold text-[#1a1a1a] border-b-2 border-[#1a1a1a] uppercase text-sm tracking-wide transition-all duration-300 hover:opacity-60"
                        >
                            Show Less
                        </button>
                    )}
                </div>
            </div>

            <style>{`
                .projects-container:hover .project-row {
                    opacity: 0.3;
                }
                .project-row {
                    transition: opacity 0.4s ease, transform 0.4s ease;
                }
                .projects-container:hover .project-row:hover {
                    opacity: 1;
                    transform: translateY(-3px);
                }
                .project-row:hover .project-title h3 {
                    color: var(--accent);
                }
                .project-row:hover .project-details p {
                    color: #1a1a1a;
                }
                .project-row:hover .project-title a {
                    color: var(--accent);
                    border-bottom-color: var(--accent);
                }
                .project-row:hover .project-details span {
                    border-color: var(--accent);
                    color: var(--accent);
                }
            `}</style>
        </section>
    );
};

export default Portfolio;