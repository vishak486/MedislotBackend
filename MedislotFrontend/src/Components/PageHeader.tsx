import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

const PageHeader = ({ title, subtitle, action }: PageHeaderProps) => (
  <div className="page-header">
    <div>
      <h2>{title}</h2>
      {subtitle && <p className="text-muted-ms mb-0 mt-1">{subtitle}</p>}
    </div>
    {action}
  </div>
);

export default PageHeader;