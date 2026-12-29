import Image from 'next/image';
import {
  BarChart3,
  Package,
  Receipt,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Variable,
  Workflow,
} from 'lucide-react';
import { type ProjectItem } from '@/lib/data';

interface ProjectVisualProps {
  project: ProjectItem;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: { box: 'w-12 h-12 rounded-xl', img: 36, icon: 20 },
  md: { box: 'w-14 h-14 rounded-2xl', img: 42, icon: 24 },
  lg: { box: 'w-16 h-16 md:w-20 md:h-20 rounded-2xl', img: 56, icon: 28 },
};

export function ProjectVisual({ project, size = 'md' }: ProjectVisualProps) {
  const dims = SIZE_CLASSES[size];
  const isLightFrame = project.logoBg === 'light' && Boolean(project.logoUrl);

  const frameClass = isLightFrame
    ? 'bg-zinc-100 border border-white/20 shadow-sm'
    : 'bg-zinc-900/90 border border-white/10';

  const renderIcon = () => {
    const className = 'text-cyan-400';
    switch (project.icon) {
      case 'Variable':
        return <Variable size={dims.icon} className={className} />;
      case 'TrendingUp':
        return <TrendingUp size={dims.icon} className={className} />;
      case 'ShoppingBag':
        return <ShoppingBag size={dims.icon} className={className} />;
      case 'BarChart3':
        return <BarChart3 size={dims.icon} className={className} />;
      case 'Workflow':
        return <Workflow size={dims.icon} className={className} />;
      case 'Sparkles':
        return <Sparkles size={dims.icon} className={className} />;
      case 'Receipt':
        return <Receipt size={dims.icon} className={className} />;
      default:
        return <Package size={dims.icon} className="text-zinc-400" />;
    }
  };

  return (
    <div className={`${dims.box} ${frameClass} flex items-center justify-center shrink-0 overflow-hidden`}>
      {project.logoUrl ? (
        <Image
          src={project.logoUrl}
          alt={`${project.title} logo`}
          width={dims.img}
          height={dims.img}
          className="object-contain p-1"
          style={{ width: dims.img, height: dims.img }}
        />
      ) : (
        renderIcon()
      )}
    </div>
  );
}
