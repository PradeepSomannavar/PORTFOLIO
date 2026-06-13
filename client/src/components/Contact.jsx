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
    const [status, setStatus] = useState('idle');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const res = await fetch('https://formspree.io/f/mjgdpbwp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error('Server error');

            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        } catch {
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="bg-[#f8f6f3] pt-1 pb-10 text-[#1a1a1a] md:pt-2 md:pb-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">Let's Work Together</h2>
                <p className="text-gray-500 text-center max-w-2xl mx-auto mb-20">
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

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium text-gray-500">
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
                                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3.5 text-sm text-[#1a1a1a] focus:outline-none focus:border-accent transition-colors placeholder:text-gray-400"
                                />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Your Email"
                                    required
                                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3.5 text-sm text-[#1a1a1a] focus:outline-none focus:border-accent transition-colors placeholder:text-gray-400"
                                />
                            </div>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Your Message"
                                rows="5"
                                required
                                className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3.5 text-sm text-[#1a1a1a] focus:outline-none focus:border-accent transition-colors resize-none placeholder:text-gray-400"
                            ></textarea>

                            {status === 'success' && (
                                <p className="text-green-400 text-sm">Message sent successfully!</p>
                            )}
                            {status === 'error' && (
                                <p className="text-red-400 text-sm">Failed to send. Try again later.</p>
                            )}
                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#6d4738] transition-all duration-300 inline-flex items-center justify-center space-x-2 w-full md:w-auto hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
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
                                <p className="mt-2 text-base text-gray-700 leading-tight break-all">{text}</p>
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
