import { useTranslation } from '@/hooks/use-translation';
import { Head } from '@inertiajs/react';
import { About } from './components/about';
import { Contact } from './components/contact';
import { Experience } from './components/experience';
import { Header } from './components/header';
import { Hero } from './components/hero';
import { Projects } from './components/projects';
import { Skills } from './components/skills';
import { HomePageProps } from './types';

export default function HomePage({
    profile,
    skills = [],
    experiences = [],
    educations = [],
    socialLinks = [],
    projects = [],
}: HomePageProps) {
    const { t } = useTranslation();

    return (
        <>
            <Head
                title={`${profile?.full_name || 'Asmin'} — ${t('hero.badge', 'Odoo Developer & Fullstack Engineer')}`}
            />

            <div className="min-h-screen bg-background text-foreground">
                <Header />

                <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
                    <div className="grid grid-cols-1 items-start md:grid-cols-[340px_1fr] md:gap-8 lg:grid-cols-[410px_1fr] lg:gap-12 xl:grid-cols-[460px_1fr]">
                        <Hero profile={profile} projectsCount={projects.length} />

                        <div className="min-w-0">
                            <About profile={profile} />
                            <Projects projects={projects} />
                            <Experience experiences={experiences} educations={educations} />
                            <Skills skills={skills} />
                            <Contact profile={profile} socialLinks={socialLinks} />
                        </div>
                    </div>
                </main>

                <footer className="bg-foreground py-10 text-background">
                    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-xs sm:flex-row sm:items-center sm:px-6">
                        <p>
                            © {new Date().getFullYear()} {profile?.full_name || 'Asmin'}.
                        </p>
                        <p className="opacity-75">
                            {t('footer.built_with', 'Dibangun dengan Laravel, Inertia.js, dan React.')}
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
