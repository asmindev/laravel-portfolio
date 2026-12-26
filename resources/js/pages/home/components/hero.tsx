import { useTranslation } from '@/hooks/use-translation';
import { ArrowRight, ArrowUpRight, User } from 'lucide-react';
import { Profile } from '../types';

interface HeroProps {
    profile: Profile | null;
    projectsCount?: number;
}

export function Hero({ profile, projectsCount = 14 }: HeroProps) {
    const { t, locale } = useTranslation();

    return (
        <aside className="md:sticky md:top-16 md:h-[calc(100svh-4rem)]">
            <div className="flex h-full items-stretch gap-6 py-8 md:py-10 xl:gap-8">
                {/* Vertical Side Rail */}
                <div
                    aria-hidden="true"
                    className="hidden shrink-0 flex-col items-center justify-between self-stretch py-1 text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase select-none xl:flex"
                >
                    <span className="[writing-mode:vertical-rl] rotate-180">
                        {t('hero.badge', 'Odoo & Fullstack')}
                    </span>
                    <span className="my-5 w-px flex-1 bg-border" />
                    <span className="[writing-mode:vertical-rl] rotate-180">
                        {new Date().getFullYear()}
                    </span>
                </div>

                {/* Main Left Profile Column */}
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-6">
                    {/* Top Metrics */}
                    <div className="flex items-center gap-8">
                        <div>
                            <p className="text-2xl font-medium tracking-tight text-foreground tabular-nums sm:text-3xl">
                                +2
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                                {locale === 'id' ? 'Tahun pengalaman' : 'Years experience'}
                            </p>
                        </div>

                        <div className="h-8 w-px bg-border" aria-hidden="true" />

                        <div>
                            <p className="text-2xl font-medium tracking-tight text-foreground tabular-nums sm:text-3xl">
                                +{projectsCount}
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                                {locale === 'id' ? 'Proyek selesai' : 'Projects shipped'}
                            </p>
                        </div>
                    </div>

                    {/* Greeting & Role */}
                    <div>
                        <h1 className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
                            {locale === 'id' ? 'Halo' : 'Hello'}
                        </h1>
                        <p className="mt-3 text-[15px] font-medium text-foreground">
                            — {profile?.full_name || 'Asmin'},{' '}
                            <span className="font-normal text-muted-foreground">
                                {t('hero.badge', 'Odoo Developer & Fullstack Engineer')}
                            </span>
                        </p>
                        <p className="mt-3.5 text-sm leading-[1.65] text-muted-foreground">
                            {t(
                                'hero.subtitle',
                                profile?.bio ||
                                    'Saya Asmin, software engineer di Kendari. Sehari-hari mengembangkan modul Odoo ERP di Technoindo serta membangun aplikasi web dan mobile dengan Laravel, React, dan Flutter.',
                            )}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-3">
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
                            >
                                <span>{t('hero.cta_contact', 'Hubungi Saya')}</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </a>

                            <a
                                href={profile?.resume_url || '/resume/preview'}
                                className="inline-flex items-center gap-1 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted/50"
                            >
                                <span>{t('hero.cta_resume', 'Resume')}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                        </div>
                    </div>

                    {/* Portrait / Photo Frame */}
                    <div className="overflow-hidden rounded-2xl border border-border/70 bg-muted/25">
                        {profile?.profile_image ? (
                            <img
                                src={profile.profile_image}
                                alt={profile.full_name || 'Asmin'}
                                className="h-44 w-full object-cover object-top lg:h-52"
                            />
                        ) : (
                            <div className="flex h-40 w-full items-center justify-center gap-3.5 px-6 text-muted-foreground lg:h-48">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-background">
                                    <User className="h-5 w-5 opacity-60" />
                                </div>
                                <div className="text-left">
                                    <p className="text-sm font-medium text-foreground">
                                        {profile?.full_name || 'Asmin'}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {t('about.location_value', 'Kendari, Indonesia')}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </aside>
    );
}
