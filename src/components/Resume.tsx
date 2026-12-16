"use client"
import { Download, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Ripple } from "@/components/ui/Ripple";
import { JOBS, EDUCATION } from "@/data/profile";

export default function Resume() {
    const handleDownloadPDF = () => {
        window.print();
    };

    return (
        <main className="min-h-screen bg-md-background py-8 px-4 transition-colors duration-400 print:p-0 print:bg-white">
            <div className="max-w-4xl mx-auto">
                {/* Header Actions */}
                <div className="mb-8 flex justify-between items-center select-none print:hidden">
                    <Link
                        href="/"
                        className="group relative flex items-center gap-2 font-display font-bold text-sm text-md-on-secondary-container bg-md-secondary-container hover:bg-md-secondary-container/80 py-2.5 px-5 rounded-[20px] hover:rounded-[14px] active:rounded-m3-sm shape-morph active:scale-[0.98] overflow-hidden"
                    >
                        <Ripple />
                        <ArrowLeft className="w-4 h-4 relative z-10" />
                        <span className="relative z-10">Back to Portfolio</span>
                    </Link>

                    <button
                        type="button"
                        onClick={handleDownloadPDF}
                        className="relative flex items-center gap-2 px-6 py-2.5 bg-md-primary text-md-on-primary rounded-[20px] hover:rounded-[14px] active:rounded-m3-sm shape-morph active:scale-[0.98] select-none shadow-sm hover:shadow-md font-display font-bold text-sm overflow-hidden cursor-pointer"
                    >
                        <Ripple />
                        <Download className="w-4 h-4 relative z-10" />
                        <span className="relative z-10">Download PDF</span>
                    </button>
                </div>

                {/* Resume Content (A4 layout styled for print & screen) */}
                <div className="overflow-x-auto pb-4 print:overflow-visible print:pb-0">
                    <div
                        className="shadow-xl rounded-sm print:shadow-none print:rounded-none"
                        style={{
                            width: '210mm',
                            minHeight: '297mm',
                            margin: '0 auto',
                            backgroundColor: '#ffffff',
                            color: '#111827'
                        }}
                    >
                        {/* Header */}
                        <div style={{ borderBottom: '4px solid #1f2937', padding: '2rem' }}>
                            <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>
                                Bobur Xamidov
                            </h1>
                            <p style={{ fontSize: '1.25rem', color: '#4b5563' }}>
                                Full Stack Developer
                            </p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem', padding: '2rem' }}>
                            {/* Left Column */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {/* Personal Info */}
                                <div>
                                    <h2 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '2px solid #d1d5db' }}>
                                        Personal Info
                                    </h2>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: '#374151' }}>
                                        <span style={{ fontSize: '0.875rem' }}>✉</span>
                                        <span style={{ wordBreak: 'break-all' }}>onswix@gmail.com</span>
                                    </div>
                                </div>

                                {/* Skills */}
                                <div>
                                    <h2 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '2px solid #d1d5db' }}>
                                        Skills
                                    </h2>
                                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                        <tbody>
                                        {[
                                            { name: 'HTML/CSS', level: 90 },
                                            { name: 'React/Vue', level: 75 },
                                            { name: 'Bootstrap', level: 80 },
                                            { name: 'Git/GitHub', level: 85 },
                                            { name: 'JavaScript', level: 70 },
                                            { name: 'Web Optimization', level: 85 },
                                            { name: 'Responsive Design', level: 80 },
                                            { name: 'Teamwork', level: 70 },
                                            { name: 'Cross-Browser', level: 85 },
                                            { name: 'TypeScript', level: 80 },
                                        ].map((skill) => (
                                            <tr key={skill.name}>
                                                <td style={{ paddingBottom: '8px', verticalAlign: 'top' }}>
                                                    <div style={{ fontSize: '12px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                                                        {skill.name}
                                                    </div>
                                                    <div style={{ width: '100%', backgroundColor: '#e5e7eb', borderRadius: '9999px', height: '6px', position: 'relative' }}>
                                                        <div
                                                            style={{
                                                                backgroundColor: '#1f2937',
                                                                height: '6px',
                                                                borderRadius: '9999px',
                                                                width: `${skill.level}%`,
                                                                position: 'absolute',
                                                                top: 0,
                                                                left: 0
                                                            }}
                                                        />
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Right Column */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {/* Summary */}
                                <div>
                                    <h2 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '2px solid #d1d5db' }}>
                                        Summary
                                    </h2>
                                    <p style={{ fontSize: '0.75rem', color: '#374151', lineHeight: '1.625', textAlign: 'justify' }}>
                                        Dynamic Full Stack Developer with over a year of experience in creating engaging and responsive web applications, dedicated to enhancing user experiences through innovative solutions. Proficiency in JavaScript and React, coupled with a strong focus on responsive design, enables the delivery of visually appealing and functional interfaces. Actively involved in open-source projects, demonstrating a commitment to collaborative development and continuous improvement. Eager to contribute to a creative team environment that values innovation and autonomy, while tackling complex challenges and advancing technical skills in impact projects.
                                    </p>
                                </div>

                                {/* Work Experience */}
                                <div>
                                    <h2 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '2px solid #d1d5db' }}>
                                        Work Experience
                                    </h2>

                                    {JOBS.map((job, idx) => (
                                        <div
                                            key={`${job.company}-${job.title}`}
                                            style={{ marginBottom: idx < JOBS.length - 1 ? '1rem' : undefined }}
                                        >
                                            <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#111827' }}>
                                                {job.title}, {job.company}{job.type === 'Part-Time' ? ' (Part-Time)' : ''}
                                            </h3>
                                            <p style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                                                {job.resumePeriod}
                                            </p>
                                            <div style={{ fontSize: '0.75rem', color: '#374151', marginLeft: '0.5rem' }}>
                                                {job.highlights.map((line) => (
                                                    <p key={line} style={{ marginBottom: '0.125rem' }}>
                                                        • {line}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Education */}
                                <div>
                                    <h2 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '2px solid #d1d5db' }}>
                                        Education
                                    </h2>
                                    <div>
                                        <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#111827' }}>
                                            {EDUCATION.resumeTitle}
                                        </h3>
                                        <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                                            {EDUCATION.resumePeriod}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
