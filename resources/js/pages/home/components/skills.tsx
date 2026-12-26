import { useTranslation } from '@/hooks/use-translation';
import { Skill } from '../types';

interface SkillsProps {
    skills: Skill[];
}

export function Skills({ skills = [] }: SkillsProps) {
    const { t } = useTranslation();

    if (!skills || skills.length === 0) return null;

    const categoryMeta: Record<string, { labelKey: string; fallback: string }> = {
        'ERP & Odoo': { labelKey: 'skills.cat.erp', fallback: 'ERP & Odoo' },
        'Backend Development': { labelKey: 'skills.cat.backend', fallback: 'Backend & API' },
        'Frontend & Mobile': { labelKey: 'skills.cat.frontend', fallback: 'Frontend & Mobile' },
        'Database & Infra': { labelKey: 'skills.cat.infra', fallback: 'Database & Infrastruktur' },
    };

    const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
        const rawCat = skill.category || 'Database & Infra';
        const bucket = rawCat === 'Tools & Methods' ? 'Database & Infra' : rawCat;
        if (!acc[bucket]) acc[bucket] = [];
        acc[bucket].push(skill);
        return acc;
    }, {});

    const orderedCategories = ['ERP & Odoo', 'Backend Development', 'Frontend & Mobile', 'Database & Infra'].filter(
        (cat) => grouped[cat] && grouped[cat].length > 0,
    );

    return (
        <section id="skills" className="scroll-mt-16 border-t border-border/80 py-14 md:py-20">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t('skills.heading', 'Keahlian & Teknologi')}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
                {t('skills.subtitle', 'Perangkat lunak dan teknologi yang rutin saya gunakan dalam produksi.')}
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {orderedCategories.map((cat) => {
                    const meta = categoryMeta[cat] || { labelKey: cat, fallback: cat };
                    return (
                        <div key={cat} className="rounded-xl border border-border/60 bg-card p-5">
                            <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                {t(meta.labelKey, meta.fallback)}
                            </h3>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {grouped[cat].map((skill) => (
                                    <span
                                        key={skill.id}
                                        className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground/90"
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
