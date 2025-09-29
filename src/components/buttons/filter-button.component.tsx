import React from "react";

type Props = {
  label: string;
  active?: boolean;
  onClick: () => void;
};

export const FilterButton: React.FC<Props> = ({ label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex h-10 items-center justify-center rounded-full px-4 text-sm font-medium transition-colors ${
        active
          ? "bg-primary/20 text-primary hover:bg-primary/30"
          : "bg-muted text-muted-foreground hover:bg-muted/70"
      }`}
    >
      {label}
    </button>
  );
};
