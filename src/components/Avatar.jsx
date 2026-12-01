import { useState } from "react";

export default function Avatar({ src, name, size = 70 }) {
  const [error, setError] = useState(false);
  const initials = (name || "?")
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (src && !error) {
    return (
      <img
        className="avatar"
        src={src}
        alt={name}
        style={{ width: size, height: size }}
        onError={() => setError(true)}
      />
    );
  }
  return (
    <div className="avatar avatar-text" style={{ width: size, height: size, fontSize: size / 3 }}>
      {initials}
    </div>
  );
}
