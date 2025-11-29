
import React from 'react';

interface SkillCardProps {
  name: string;
  icon: React.ReactNode;
}

const SkillCard: React.FC<SkillCardProps> = ({ name, icon }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-2 p-4 bg-primary/50 rounded-lg hover:bg-primary transition-all duration-300">
      <div className="text-5xl text-accent">{icon}</div>
      <h4 className="font-semibold text-light">{name}</h4>
    </div>
  );
};

export default SkillCard;
