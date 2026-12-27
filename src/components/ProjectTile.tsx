import type { Project } from '../types';
import { formatTagList, toTitleCase, truncateText } from '../utils/display';
import { Button } from './Button';

interface ProjectTileProps {
  project: Project;
  excerptLength?: number;
  onOpen: (id: string) => void;
}

export function ProjectTile({
  project,
  excerptLength = 160,
  onOpen,
}: ProjectTileProps) {
  return (
    <li
      className="project-card"
      onClick={() => onOpen(project.id)}
      tabIndex={0}
      role="button"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project.id);
        }
      }}
    >
      <div className="project-card__tile">
        <div
          className="project-card__visual"
          style={{ backgroundImage: `url(${project.cardImage ?? project.image})` }}
        >
          <div className="project-card__scrim" aria-hidden />
          <span className="project-card__nda">NDA</span>
          <div className="project-card__content">
            <h3 className="project-card__title">
              {project.cardTitle ?? toTitleCase(project.title)}
            </h3>
            <p className="project-card__excerpt">
              {truncateText(
                project.cardDescription ?? project.summary,
                excerptLength,
              )}
            </p>
            <p className="project-card__tags">
              {project.cardTags?.join(', ') ?? formatTagList(project.tags)}
            </p>
          </div>
          <span className="project-card__year">{project.year}</span>
          <Button
            compact
            showArrow
            variant="blue"
            className="project-card__open"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(project.id);
            }}
            aria-label={`Open ${project.cardTitle ?? toTitleCase(project.title)}`}
          >
            {''}
          </Button>
        </div>
      </div>
    </li>
  );
}
