import { useTranslation } from '@/hooks/use-translation';
import { Link } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectsProps {
    projects: Project[];
}

export function getProjectBaseSlug(slug: string): string {
    return slug.replace(/-\d+$/, '');
}

function getProjectCategoryLabel(project: Project): string {
    const names = (project.technologies || []).map((t) => t.name.toLowerCase());
    const title = (project.title || '').toLowerCase();
    if (names.includes('odoo') || title.includes('erp')) return 'ERP · Odoo';
    if (names.includes('flutter')) return 'Web & Mobile';
    return 'Fullstack Web';
}

export function Projects({ projects = [] }: ProjectsProps) {
    const { t } = useTranslation();

    if (!projects || projects.length === 0) return null;

    const featured = projects.slice(0, 6);

    return (
        <section id="projects" className="scroll-mt-16 border-t border-border/80 py-14 md:py-20">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                        {t('projects.heading', 'Proyek Pilihan')}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                        {t(
                            'projects.subtitle',
                            'Beberapa sistem ERP, aplikasi web, dan mobile yang pernah saya rancang dan bangun.',
                        )}
                    </p>
                </div>

                <Link
                    href="/portfolio"
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground transition-opacity hover:opacity-70"
                >
                    <span>
                        {t('projects.view_all', 'Lihat semua proyek')} ({projects.length})
                    </span>
                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {featured.map((project, idx) => {
                    const baseSlug = getProjectBaseSlug(project.slug);
                    const title = t(`project.${baseSlug}.title`, project.title);
                    const description = t(
                        `project.${baseSlug}.description`,
                        project.description || '',
                    );
                    const categoryLabel = getProjectCategoryLabel(project);
                    const indexLabel = String(idx + 1).padStart(2, '0');

                    return (
                        <Link
                            key={project.id}
                            href={`/portfolio/${project.slug}`}
                            className="group flex flex-col justify-between rounded-xl border border-border/70 bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-muted/20"
                        >
                            <div>
                                <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span className="font-mono">
                                        {indexLabel} · {categoryLabel}
                                    </span>
                                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                                </div>

                                <h3 className="mt-3 text-base font-semibold text-foreground group-hover:underline group-hover:underline-offset-4">
                                    {title}
                                </h3>

                                {description && (
                                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                                        {description}
                                    </p>
                                )}
                            </div>

                            {project.technologies && project.technologies.length > 0 && (
                                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/50 pt-4">
                                    {project.technologies.slice(0, 4).map((tech) => (
                                        <span
                                            key={tech.id}
                                            className="rounded-md bg-muted/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                                        >
                                            {tech.name}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}
