import { useTranslation } from '@/hooks/use-translation';
import { Header } from '@/pages/home/components/header';
import { getProjectBaseSlug } from '@/pages/home/components/projects';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Github } from 'lucide-react';
import Markdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';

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

interface ProjectImage {
    id: number;
    image_url: string;
    caption: string | null;
    order: number;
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
    start_date: string | null;
    end_date: string | null;
    status: string;
    is_featured: boolean;
    tags: Tag[];
    technologies: Technology[];
    images: ProjectImage[];
}

interface Props {
    project: Project;
}

function normalizeContent(content: string): string {
    return content
        .replace(/\\n/g, '\n')
        .replace(/\r\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n');
}

function getCategoryBadge(project: Project): string {
    const names = (project.technologies || []).map((t) => t.name.toLowerCase());
    const title = (project.title || '').toLowerCase();
    if (names.includes('odoo') || title.includes('erp')) return 'ERP · Odoo';
    if (names.includes('flutter')) return 'Web & Mobile';
    return 'Fullstack Web';
}

export default function PortfolioShow({ project }: Props) {
    const { t, locale } = useTranslation();

    const baseSlug = getProjectBaseSlug(project.slug);
    const title = t(`project.${baseSlug}.title`, project.title);
    const description = t(`project.${baseSlug}.description`, project.description || '');
    const content = project.content ? normalizeContent(project.content) : '';
    const categoryLabel = getCategoryBadge(project);

    const formatDate = (date: string) =>
        new Date(date).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-US', {
            month: 'short',
            year: 'numeric',
        });

    return (
        <>
            <Head title={`${title} — Asmin`} />

            <div className="flex min-h-screen flex-col bg-background text-foreground">
                <Header />

                <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 pb-20 sm:px-6 md:py-14">
                    <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span>{t('projects.back', 'Kembali ke semua proyek')}</span>
                    </Link>

                    <article className="mt-8">
                        <header>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                                <span className="font-mono font-medium text-foreground/80">
                                    {categoryLabel}
                                </span>
                                {(project.start_date || project.end_date) && (
                                    <>
                                        <span>·</span>
                                        <span className="inline-flex items-center gap-1.5 font-mono">
                                            <Calendar className="h-3.5 w-3.5" />
                                            {project.start_date ? formatDate(project.start_date) : ''}
                                            {project.end_date
                                                ? ` — ${formatDate(project.end_date)}`
                                                : ` — ${t('exp.present', 'Sekarang')}`}
                                        </span>
                                    </>
                                )}
                            </div>

                            <h1 className="mt-3 text-3xl leading-[1.18] font-semibold tracking-tight text-foreground sm:text-4xl">
                                {title}
                            </h1>

                            {description && (
                                <p className="mt-4 text-base leading-[1.75] text-muted-foreground sm:text-lg">
                                    {description}
                                </p>
                            )}

                            {/* Horizontal Metadata Strip */}
                            {(project.technologies?.length > 0 ||
                                project.project_url ||
                                project.github_url) && (
                                <div className="mt-7 flex flex-col justify-between gap-4 border-y border-border/70 py-4 sm:flex-row sm:items-center">
                                    {project.technologies && project.technologies.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5">
                                            {project.technologies.map((tech) => (
                                                <span
                                                    key={tech.id}
                                                    className="rounded-md bg-muted px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                                                >
                                                    {tech.name}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    {(project.project_url || project.github_url) && (
                                        <div className="flex shrink-0 items-center gap-3">
                                            {project.project_url && (
                                                <a
                                                    href={project.project_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3.5 py-1.5 text-xs font-medium text-background transition-opacity hover:opacity-90"
                                                >
                                                    <span>{t('projects.live', 'Kunjungi Situs')}</span>
                                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                                </a>
                                            )}

                                            {project.github_url && (
                                                <a
                                                    href={project.github_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/50"
                                                >
                                                    <Github className="h-3.5 w-3.5" />
                                                    <span>{t('projects.source', 'Kode Sumber')}</span>
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                        </header>

                        {project.detailed_description && (
                            <div className="mt-8 border-l-2 border-foreground/70 pl-4 text-[15px] leading-[1.75] text-foreground/90">
                                {project.detailed_description}
                            </div>
                        )}

                        {content && (
                            <div className="mt-8 text-[15px] leading-[1.8] text-muted-foreground [&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-foreground [&_h3]:mt-9 [&_h3]:first:mt-0 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:tracking-tight [&_h3]:text-foreground [&_h4]:mt-5 [&_h4]:text-base [&_h4]:font-semibold [&_h4]:text-foreground [&_li]:ml-4 [&_li]:list-disc [&_p]:mt-3 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:mt-2.5 [&_ul]:space-y-2">
                                <Markdown rehypePlugins={[rehypeRaw]}>{content}</Markdown>
                            </div>
                        )}

                        {/* Bottom Navigation */}
                        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-border/70 pt-8 sm:flex-row sm:items-center">
                            <Link
                                href="/portfolio"
                                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                <span>{t('projects.back', 'Kembali ke semua proyek')}</span>
                            </Link>

                            <a
                                href="/#contact"
                                className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-opacity hover:opacity-75"
                            >
                                <span>{t('contact.heading', 'Mari Berkolaborasi')}</span>
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>
                    </article>
                </main>

                <footer className="mt-auto bg-foreground py-10 text-background">
                    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-xs sm:flex-row sm:items-center sm:px-6">
                        <p>© {new Date().getFullYear()} Asmin.</p>
                        <p className="opacity-75">
                            {t('footer.built_with', 'Dibangun dengan Laravel, Inertia.js, dan React.')}
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
