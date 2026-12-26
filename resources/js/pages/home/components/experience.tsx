import { useTranslation } from '@/hooks/use-translation';
import { Education, Experience as ExperienceType } from '../types';

interface ExperienceProps {
    experiences: ExperienceType[];
    educations: Education[];
}

export function Experience({ experiences = [], educations = [] }: ExperienceProps) {
    const { t, locale } = useTranslation();

    const formatDate = (date: string | null, isCurrent?: boolean) => {
        if (isCurrent || !date) return t('exp.present', 'Sekarang');
        return new Date(date).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-US', {
            month: 'short',
            year: 'numeric',
        });
    };

    return (
        <section id="experience" className="scroll-mt-16 border-t border-border/80 py-14 md:py-20">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t('exp.heading', 'Pengalaman Kerja')}
            </h2>

            <div className="mt-8 space-y-8 border-l border-border/80 pl-6">
                {experiences.map((exp, idx) => {
                    const n = idx + 1;
                    const position = t(`exp.${n}.position`, exp.position);
                    const company = t(`exp.${n}.company`, exp.company_name);
                    const type = t(`exp.${n}.type`, exp.employment_type || '');
                    const summary = t(`exp.${n}.summary`, exp.description || '');
                    const bullets = summary
                        .split('\n')
                        .map((line) => line.replace(/^[•\-]\s*/, '').trim())
                        .filter(Boolean);

                    return (
                        <div key={exp.id} className="relative">
                            <span
                                aria-hidden="true"
                                className={`absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-background ${
                                    exp.is_current ? 'bg-foreground' : 'bg-border'
                                }`}
                            />

                            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                                <h3 className="text-base font-semibold text-foreground">
                                    {position} ·{' '}
                                    <span className="font-normal text-muted-foreground">{company}</span>
                                </h3>
                                <span className="font-mono text-xs text-muted-foreground">
                                    {formatDate(exp.start_date)} —{' '}
                                    {formatDate(exp.end_date, exp.is_current)}
                                </span>
                            </div>

                            {(type || exp.location) && (
                                <p className="mt-0.5 text-xs text-muted-foreground/80">
                                    {[type, exp.location].filter(Boolean).join(' · ')}
                                </p>
                            )}

                            {bullets.length > 0 && (
                                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                                    {bullets.map((line, lineIdx) => (
                                        <li key={lineIdx} className="flex gap-2.5">
                                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/50" />
                                            <span>{line}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    );
                })}
            </div>

            {educations.length > 0 && (
                <div className="mt-14 border-t border-border/60 pt-10">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {t('edu.heading', 'Pendidikan')}
                    </h3>

                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                        {educations.map((edu, idx) => {
                            const n = idx + 1;
                            const degree = t(`edu.${n}.degree`, edu.degree);
                            const desc = t(`edu.${n}.desc`, edu.description || '');

                            return (
                                <div
                                    key={edu.id}
                                    className="rounded-xl border border-border/70 bg-card p-5"
                                >
                                    <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                                        <span>
                                            {new Date(edu.start_date).getFullYear()} —{' '}
                                            {edu.end_date
                                                ? new Date(edu.end_date).getFullYear()
                                                : t('exp.present', 'Sekarang')}
                                        </span>
                                        {edu.gpa && <span>GPA {edu.gpa}</span>}
                                    </div>
                                    <h4 className="mt-2 text-sm font-semibold text-foreground">
                                        {edu.institution}
                                    </h4>
                                    <p className="text-sm text-muted-foreground">{degree}</p>
                                    {desc && (
                                        <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground/90">
                                            {desc}
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </section>
    );
}
