import { useTranslation } from '@/hooks/use-translation';
import { cn } from '@/lib/utils';
import { EditorialShell } from '@/pages/home/components/editorial-shell';
import { Header } from '@/pages/home/components/header';
import { getProjectBaseSlug } from '@/pages/home/components/projects';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';

interface Tag {
    id: number;
    name: string;
    slug: string;
    color: string | null;
}

interface Technology {
    id: number;
    name: string;
    slug: string;
    icon: string | null;
    category: string | null;
}

interface Project {
    id: number;
    title: string;
    slug: string;
    description: string | null;
    detailed_description: string | null;
    content: string | null;
    thumbnail: string | null;
    project_url: string | null;
    github_url: string | null;
    demo_url: string | null;
    is_featured: boolean;
    tags: Tag[];
    technologies: Technology[];
}

interface Props {
    projects: Project[];
}

type FilterCategory = 'all' | 'erp' | 'web';

function isErpProject(p: Project): boolean {
    const names = (p.technologies || []).map((t) => t.name.toLowerCase());
    const title = (p.title || '').toLowerCase();
    const desc = (p.description || '').toLowerCase();
    return names.includes('odoo') || title.includes('erp') || desc.includes('erp') || desc.includes('odoo');
}

export default function PortfolioIndex({ projects = [] }: Props) {
    const { t } = useTranslation();
    const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');

    const erpCount = useMemo(() => projects.filter(isErpProject).length, [projects]);
    const webCount = useMemo(() => projects.filter((p) => !isErpProject(p)).length, [projects]);

    const filteredProjects = useMemo(() => {
        if (activeFilter === 'erp') return projects.filter(isErpProject);
        if (activeFilter === 'web') return projects.filter((p) => !isErpProject(p));
        return projects;
    }, [projects, activeFilter]);

    const filters: { id: FilterCategory; label: string; count: number }[] = [
        { id: 'all', label: t('projects.filter_all', 'Semua'), count: projects.length },
        { id: 'erp', label: t('projects.filter_erp', 'ERP & Odoo'), count: erpCount },
        { id: 'web', label: t('projects.filter_web', 'Web & Mobile'), count: webCount },
    ];

    return (
        <>
            <Head title={`${t('projects.all_title', 'Semua Proyek')} — Asmin`} />

            <EditorialShell>
                <Header />

                <main className="px-4 py-12 pb-20 sm:px-6 sm:py-16">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span>{t('projects.back_home', 'Kembali ke beranda')}</span>
                    </Link>

                    <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        {t('projects.all_title', 'Semua Proyek')}
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {t(
                            'projects.all_subtitle',
                            'Kumpulan proyek implementasi Odoo ERP, aplikasi web fullstack, dan pengembangan mobile.',
                        )}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-2">
                        {filters.map((filter) => (
                            <button
                                key={filter.id}
                                type="button"
                                onClick={() => setActiveFilter(filter.id)}
                                className={cn(
                                    'rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors',
                                    activeFilter === filter.id
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-muted/50 text-muted-foreground hover:text-foreground',
                                )}
                            >
                                {filter.label} ({filter.count})
                            </button>
                        ))}
                    </div>

                    {filteredProjects.length === 0 ? (
                        <p className="py-12 text-sm text-muted-foreground">
                            {t('projects.empty', 'Belum ada proyek pada kategori ini.')}
                        </p>
                    ) : (
                        <div className="mt-8 grid gap-5 sm:grid-cols-2">
                            {filteredProjects.map((project) => {
                                const baseSlug = getProjectBaseSlug(project.slug);
                                const title = t(`project.${baseSlug}.title`, project.title);
                                const description = t(
                                    `project.${baseSlug}.description`,
                                    project.description || '',
                                );

                                return (
                                    <Link
                                        key={project.id}
                                        href={`/portfolio/${project.slug}`}
                                        className="group flex flex-col justify-between rounded-xl border border-border/50 bg-muted/20 p-6 transition-colors hover:border-border hover:bg-muted/40"
                                    >
                                        <div>
                                            <div className="flex items-start justify-between gap-3">
                                                <h2 className="text-base font-semibold text-foreground group-hover:underline group-hover:underline-offset-4">
                                                    {title}
                                                </h2>
                                                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                                            </div>

                                            {description && (
                                                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                                                    {description}
                                                </p>
                                            )}
                                        </div>

                                        {project.technologies && project.technologies.length > 0 && (
                                            <div className="mt-5 flex flex-wrap gap-1.5">
                                                {project.technologies.slice(0, 4).map((tech) => (
                                                    <span
                                                        key={tech.id}
                                                        className="rounded-md bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground ring-1 ring-border/50"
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
                    )}
                </main>

                <footer className="bg-foreground py-10 text-background">
                    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-xs sm:flex-row sm:items-center sm:px-6">
                        <p>© {new Date().getFullYear()} Asmin.</p>
                        <p className="opacity-75">
                            {t('footer.built_with', 'Dibangun dengan Laravel, Inertia.js, dan React.')}
                        </p>
                    </div>
                </footer>
            </EditorialShell>
        </>
    );
}
