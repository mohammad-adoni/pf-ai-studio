
import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-extrabold text-light">{title}</h2>
      <p className="text-lg text-light/70">{subtitle}</p>
    </div>
  );
};

export default SectionTitle;
