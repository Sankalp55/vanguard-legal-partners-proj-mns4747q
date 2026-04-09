import * as React from "react";

export type CardContainerProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Optional className for the outer container */
  className?: string;
};

export function CardContainer({ className, ...props }: CardContainerProps) {
  return (
    <div
      className={className}
      style={{ perspective: "1000px" }}
      {...props}
    />
  );
}

export type CardBodyProps = React.HTMLAttributes<HTMLDivElement> & {
  className?: string;
};

export function CardBody({ className, ...props }: CardBodyProps) {
  return <div className={className} {...props} />;
}

export type CardItemProps<T extends React.ElementType = "div"> = {
  as?: T;
  className?: string;
  children?: React.ReactNode;
  /**
   * Common prop used by 3D card examples; kept for compatibility.
   * This lightweight implementation does not apply transforms.
   */
  translateZ?: number | string;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function CardItem<T extends React.ElementType = "div">({
  as,
  className,
  children,
  translateZ: _translateZ,
  ...props
}: CardItemProps<T>) {
  const Comp = (as ?? "div") as React.ElementType;
  return (
    <Comp className={className} {...props}>
      {children}
    </Comp>
  );
}

export default CardContainer;
