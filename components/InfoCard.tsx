
import React from 'react';

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ icon, title, subtitle }) => {
  return (
    <div className="bg-primary/50 p-4 rounded-lg text-center shadow-lg">
      <div className="text-accent inline-block mb-1">
        {icon}
      </div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-sm text-light/70">{subtitle}</p>
    </div>
  );
};

export default InfoCard;
