"use client";

import React from "react";
import "./StarBorder.css";

interface StarBorderProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  color?: string;
  speed?: string;
  thickness?: number;
  className?: string;
  children?: React.ReactNode;
}

export default function StarBorder({
  as: Component = "button",
  className = "",
  color = "white",
  speed = "1.5s",
  thickness = 1,
  children,
  ...rest
}: StarBorderProps) {
  const Tag = Component as any;
  return (
    <Tag
      className={`star-border-container ${className}`}
      style={{
        padding: `${thickness}px 0`,
        ...rest.style
      }}
      {...rest}
    >
      <div
        className="border-gradient-bottom"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
          animationDuration: speed
        }}
      />
      <div
        className="border-gradient-top"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
          animationDuration: speed
        }}
      />
      <div className="inner-content">{children}</div>
    </Tag>
  );
}
