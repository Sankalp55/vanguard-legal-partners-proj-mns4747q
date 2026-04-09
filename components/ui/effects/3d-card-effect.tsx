'use client';

import * as React from 'react';

type DivProps = React.HTMLAttributes<HTMLDivElement>;

/**
 * Compatibility exports for components expecting the Aceternity-style 3D card API.
 * These are lightweight wrappers to avoid build-time export errors.
 */
export function CardContainer({ className, ...props }: DivProps) {
  return (
    <div
      className={className}
      style={{ perspective: '1000px', ...(props.style ?? {}) }}
      {...props}
    />
  );
}

export function CardBody({ className, ...props }: DivProps) {
  return (
    <div
      className={className}
      style={{ transformStyle: 'preserve-3d', ...(props.style ?? {}) }}
      {...props}
    />
  );
}

export type CardItemProps = DivProps & {
  translateZ?: number | string;
  rotateX?: number | string;
  rotateY?: number | string;
};

export function CardItem({
  className,
  translateZ,
  rotateX,
  rotateY,
  style,
  ...props
}: CardItemProps) {
  const tz =
    typeof translateZ === 'number'
      ? `${translateZ}px`
      : translateZ ?? undefined;

  const rx =
    typeof rotateX === 'number' ? `${rotateX}deg` : rotateX ?? undefined;
  const ry =
    typeof rotateY === 'number' ? `${rotateY}deg` : rotateY ?? undefined;

  const transformParts = [
    tz ? `translateZ(${tz})` : null,
    rx ? `rotateX(${rx})` : null,
    ry ? `rotateY(${ry})` : null
  ].filter(Boolean);

  return (
    <div
      className={className}
      style={{
        transform: transformParts.length ? transformParts.join(' ') : undefined,
        ...(style ?? {})
      }}
      {...props}
    />
  );
}
