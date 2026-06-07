import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPaperPlane, FaPhone } from 'react-icons/fa';

const MotionDiv = motion.div;

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`);
        const body = encodeURIComponent(`${formData.message}\n\nFrom: ${formData.name}\nEmail: ${formData.email}`);
        window.location.href = `mailto:pradeep.s0636@gmail.com?subject=${subject}&body=${body}`;
    };

    return (
        <section id="contact" className="bg-black py-16 text-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">Let's Work Together</h2>
                <p className="text-gray-400 text-center max-w-2xl mx-auto mb-20">
                    Open to software developer, AI/ML engineer, full-stack AI, and applied ML opportunities.
                </p>

                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[340px_1fr] lg:gap-12">
                    <MotionDiv
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-7"
                    >
                        <div className="space-y-4">
                            <ContactItem icon={<FaEnvelope size={18} />} label="Email" text="pradeep.s0636@gmail.com" href="mailto:pradeep.s0636@gmail.com" />
                            <ContactItem icon={<FaPhone size={18} />} label="Phone" text="+91 6364739856" href="tel:+916364739856" />
                            <ContactItem icon={<FaMapMarkerAlt size={18} />} label="Location" text="Belagavi, Karnataka, India" />
                        </div>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium text-gray-400">
                            <a href="https://github.com/PradeepSomannavar" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent transition-colors" aria-label="GitHub">
                                <FaGithub size={18} /> GitHub
                            </a>
                            <a href="https://www.linkedin.com/in/pradeep-somannavar" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent transition-colors" aria-label="LinkedIn">
                                <FaLinkedin size={18} /> LinkedIn
                            </a>
                            <a href="mailto:pradeep.s0636@gmail.com" className="inline-flex items-center gap-2 hover:text-accent transition-colors" aria-label="Gmail">
                                <FaEnvelope size={18} /> Gmail
                            </a>
                        </div>
                    </MotionDiv>

                    <MotionDiv
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full"
                    >
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your Name"
                                    required
                                    className="w-full bg-black border border-gray-800 rounded-lg px-4 py-3.5 text-sm focus:outline-none focus:border-accent transition-colors"
                                />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Your Email"
                                    required
                                    className="w-full bg-black border border-gray-800 rounded-lg px-4 py-3.5 text-sm focus:outline-none focus:border-accent transition-colors"
                                />
                            </div>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Your Message"
                                rows="5"
                                required
                                className="w-full bg-black border border-gray-800 rounded-lg px-4 py-3.5 text-sm focus:outline-none focus:border-accent transition-colors resize-none"
                            ></textarea>

                            <button
                                type="submit"
                                className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#d40042] transition-all duration-300 inline-flex items-center justify-center space-x-2 w-full md:w-auto hover:-translate-y-0.5"
                            >
                                <span>Send Message</span>
                                <FaPaperPlane />
                            </button>
                        </form>
                    </MotionDiv>
                </div>
            </div>
        </section>
    );
};

const ContactItem = ({ icon, label, text, href }) => {
    const content = (
        <div className="grid min-h-[64px] grid-cols-[36px_1fr] items-center gap-4">
            <div className="flex h-9 w-9 items-center justify-center text-accent">
                {icon}
            </div>
            <div className="min-w-0">
                <p className="text-gray-500 text-xs uppercase tracking-wide leading-none">{label}</p>
                <p className="mt-2 text-base text-gray-200 leading-tight break-all">{text}</p>
            </div>
        </div>
    );

    if (!href) {
        return content;
    }

    return (
        <a href={href}>
            {content}
        </a>
    );
};

export default Contact;
