import React from 'react';

interface BubbleCardProps {
  label: string;
  color: string;
}

const BubbleCard: React.FC<BubbleCardProps> = ({ label, color }) => {
  return (
    <div
      className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-semibold shadow-lg cursor-pointer select-none`}
      style={{ backgroundColor: color }}
    >
      {label}
    </div>
  );
};

export default BubbleCard;
