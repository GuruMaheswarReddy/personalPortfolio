import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const initialsFor = (title: string) =>
  title
    .replace(/[–—-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.image) && !imgFailed;

  const inner = (
    <>
      {/* Preview */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-neutral-800 bg-neutral-950">
        {showImage ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-neutral-950">
            <span className="text-4xl font-bold text-neutral-800 tracking-tight select-none" aria-hidden="true">
              {initialsFor(project.title)}
            </span>
            <span className="text-[10px] font-mono text-neutral-600 tracking-wide">{project.category}</span>
          </div>
        )}
        {project.status === 'LIVE' && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold bg-black/80 border border-emerald-500/40 text-emerald-400 px-2 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> LIVE
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col grow">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="text-[11px] font-mono text-emerald-500 border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5">
            {project.category}
          </span>
          <span className="text-[11px] font-mono text-neutral-600">{project.id}</span>
        </div>

        <h3 className="text-lg font-bold text-white leading-snug group-hover:text-emerald-400 transition-colors">
          {project.title}
        </h3>

        <p className="text-neutral-400 text-sm leading-relaxed mt-2 grow">
          {project.description}
        </p>

        <p className="text-neutral-500 text-xs leading-relaxed mt-3 border-t border-neutral-900 pt-3">
          <span className="text-neutral-300 font-medium">My contribution: </span>
          {project.contribution}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tech.map((t) => (
            <span key={t} className="text-[11px] text-neutral-300 bg-neutral-900 px-2 py-1 border border-neutral-800 font-mono">
              {t}
            </span>
          ))}
        </div>

        {project.link && (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 mt-5">
            Visit live website <ExternalLink className="w-4 h-4" />
          </span>
        )}
      </div>
    </>
  );

  const shellClass =
    'group relative border border-neutral-800 bg-black/60 hover:border-neutral-600 transition-colors flex flex-col h-full overflow-hidden';

  if (project.link) {
    return (
      <a href={project.link} target="_blank" rel="noopener noreferrer" className={`${shellClass} block`}>
        {inner}
      </a>
    );
  }

  return <div className={shellClass}>{inner}</div>;
};

export default ProjectCard;
