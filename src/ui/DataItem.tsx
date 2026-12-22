import type { ReactNode } from "react";

type DataItemProps = {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  className?: string;
};

function DataItem({ icon, label, children, className = "" }: DataItemProps) {
  return (
    <div className={`flex items-center gap-4 py-2 ${className}`.trim()}>
      <span className="flex items-center gap-2 font-medium [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-(--color-brand-600)">
        {icon}
        <span>{label}</span>
      </span>
      {children}
    </div>
  );
}

export default DataItem;
