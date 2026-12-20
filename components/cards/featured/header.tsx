import { FC } from "react";

interface HeaderProps {
  title: string;
  tag: string;
}

const Header: FC<HeaderProps> = ({ title, tag }) => {
  return (
    <div className="bg-secondary-background flex flex-none flex-nowrap relative px-5 py-4 w-full items-center justify-between border-b border-border">
      <div className="flex items-center gap-3">
        <span className="w-1 h-6 rounded-full bg-blue-joust opacity-80 flex-shrink-0" />
        <p className="text-base font-semibold leading-tight text-primary-foreground">
          {title}
        </p>
      </div>
      <p className="text-xs font-medium font-pixel text-secondary-foreground whitespace-nowrap ml-3">
        {tag}
      </p>
    </div>
  );
};

export default Header;
