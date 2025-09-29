export type DockItem = {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

export interface DockProps {
  items: DockItem[];
}

export type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: string;
};
