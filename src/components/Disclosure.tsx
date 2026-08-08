import React, { useState } from "react";

interface DisclosureProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function Disclosure({
  title,
  children,
  defaultOpen = false,
}: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = `disclosure-${title.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "6px",
        marginBottom: "10px",
        overflow: "hidden",
      }}
    >
      <button
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "100%",
          textAlign: "left",
          padding: "14px 16px",
          background: "#f3f4f6",
          border: "none",
          cursor: "pointer",
          fontWeight: 600,
          fontSize: "16px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span>{isOpen ? "▼" : "▶"}</span>
        {title}
      </button>

      <div
        id={contentId}
        hidden={!isOpen}
        style={{
          padding: isOpen ? "16px" : "0 16px",
          background: "white",
        }}
      >
        {children}
      </div>
    </div>
  );
}