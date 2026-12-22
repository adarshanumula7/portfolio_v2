const iconModules = import.meta.glob("../assets/icons/*", {
  eager: true,
  query: "?url",
  import: "default",
});

export function getIconUrl(filename) {
  if (!filename) return null;
  return iconModules[`../assets/icons/${filename}`] || null;
}

export function AppIcon({ name, alt = "", className = "icon", fallback = "•" }) {
  const src = getIconUrl(name);

  if (!src) {
    return (
      <span className={`icon-fallback ${className}`} aria-hidden="true">
        {fallback}
      </span>
    );
  }

  return <img src={src} alt={alt} className={className} />;
}