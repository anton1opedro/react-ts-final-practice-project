import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";

type BaseProps = {
  children: ReactNode;
  textOnly?: boolean;
};

type ButtonProps = ComponentPropsWithoutRef<"button"> &
  BaseProps & { to?: never };
type ButtonLinkProps = LinkProps & BaseProps & { to: string };

function isRouterLink(
  props: ButtonProps | ButtonLinkProps,
): props is ButtonLinkProps {
  return "to" in props;
}

function Button(props: ButtonProps | ButtonLinkProps) {
  if (isRouterLink(props)) {
    return (
      <Link
        className={`button ${props.textOnly ? "button--text-only" : ""}`}
        {...props}
      >
        {props.children}
      </Link>
    );
  }

  return (
    <button
      className={`button ${props.textOnly ? "button--text-only" : ""}`}
      {...props}
    >
      {props.children}
    </button>
  );
}

export { Button };
