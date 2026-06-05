import { FC } from "react";

interface HeaderProps {
  title: string;
  tag: string;
}

const Header: FC<HeaderProps> = ({ title, tag }) => {
  return (
    <div className="bg-secondary-background flex flex-none flex-nowrap relative p-6 w-full items-center justify-between h-18 border border-border rounded-3xl">
      <p className="text-lg font-medium leading-3 text-primary-foreground">
        {title}
      </p>
      <p className="text-lg font-medium font-pixel leading-3 text-secondary-foreground">
        {tag}
      </p>
    </div>
  );
};

export default Header;
