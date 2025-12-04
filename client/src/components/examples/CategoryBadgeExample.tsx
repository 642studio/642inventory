import { CategoryBadge } from "../CategoryBadge";

export default function CategoryBadgeExample() {
  const categories = ["cables/video", "cables/audio", "cables", "pc", "tools", "audio", "storage"];
  
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <CategoryBadge key={cat} category={cat} />
      ))}
    </div>
  );
}
