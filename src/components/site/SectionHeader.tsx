export function SectionHeader({
  eyebrow,
  title,
  description,
  light,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} mb-12 md:mb-16`}>
      {eyebrow && <div className={`gold-divider mb-5 ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</div>}
      <h2 className={`text-3xl md:text-5xl leading-[1.1] ${light ? "text-white" : "text-foreground"}`}>{title}</h2>
      {description && (
        <p className={`mt-5 text-base md:text-lg ${light ? "text-white/70" : "text-muted-foreground"}`}>
          {description}
        </p>
      )}
    </div>
  );
}