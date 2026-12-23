import { ProjectCard } from '@/components/project/ProjectCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { projects } from '@/data/projects';
import type { Locale } from '@/i18n/config';

export const metadata = {
  title: 'Projects',
};

type ProjectsPageProps = {
  params: Promise<{
    locale: Locale;
  }>;
};

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { locale } = await params;

  return (
    <div>
      <SectionTitle title="Projects" />
      <div>
        {projects.map((project) => (
          <ProjectCard key={project.slug} locale={locale} project={project} trimFirstBorder />
        ))}
      </div>
    </div>
  );
}
