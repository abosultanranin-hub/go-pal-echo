import { Link } from "react-router-dom";

interface SectionHeaderProps {
  title: string;
  viewAllLink?: string;
}

const SectionHeader = ({ title, viewAllLink }: SectionHeaderProps) => {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold text-foreground">
          {title}
          <span className="block h-1 w-12 bg-primary mt-1 rounded" />
        </h2>
        {viewAllLink && (
          <Link to={viewAllLink} className="text-primary text-sm font-semibold hover:underline">
            عرض الكل
          </Link>
        )}
      </div>
      <hr className="border-border" />
    </div>
  );
};

export default SectionHeader;
