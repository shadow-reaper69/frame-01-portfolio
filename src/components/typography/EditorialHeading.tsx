import React from 'react';
import { MaskedText } from '@/components/motion/MaskedText';

interface EditorialHeadingProps {
  index?: string;
  eyebrow?: string;
  title: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  animate?: boolean;
}

export const EditorialHeading: React.FC<EditorialHeadingProps> = ({
  index,
  eyebrow,
  title,
  as = 'h2',
  className = '',
  animate = true,
}) => {
  return (
    <div className={className}>
      {(index || eyebrow) && (
        <div className="flex items-center gap-3 mb-4 font-mono text-xs tracking-[0.16em] uppercase text-[#92969D]">
          {index && <span className="text-[#F9ED69] font-medium">{index}</span>}
          {index && eyebrow && <span className="text-[#3C414B]">/</span>}
          {eyebrow && <span>{eyebrow}</span>}
        </div>
      )}
      {animate ? (
        <MaskedText
          text={title}
          as={as}
          className="text-section-display text-[#F4F3EE] uppercase"
        />
      ) : (
        React.createElement(
          as,
          { className: 'text-section-display text-[#F4F3EE] uppercase' },
          title
        )
      )}
    </div>
  );
};

