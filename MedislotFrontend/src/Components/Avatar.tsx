interface AvatarProps {
  name: string;
  size?: number;
}

const Avatar = ({ name, size = 48 }: AvatarProps) => {
  const initials = name
    .replace(/^Dr\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  return (
    <span
      role="img"
      aria-label={name}
      className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-bold flex-shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.36, background: "linear-gradient(135deg, #0d9488, #2563eb)" }}
    >
      {initials || "?"}
    </span>
  );
};

export default Avatar;