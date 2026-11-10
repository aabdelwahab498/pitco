import { forwardRef, type ComponentProps } from "react";
import { Link } from "@tanstack/react-router";
import { langParam, useLocale } from "./locale";

/** Unprefixed app paths; LLink adds the active language prefix (/en) automatically. */
export type AppPath =
  | "/" | "/about" | "/services" | "/services/$slug" | "/projects" | "/projects/$slug"
  | "/clients" | "/contact" | "/request-quote" | "/thank-you";

type Props = Omit<ComponentProps<typeof Link>, "to" | "params" | "search"> & {
  to: AppPath;
  params?: Record<string, string>;
  search?: Record<string, unknown>;
};

/** The single place that maps app paths onto the optional `{-$lang}` route segment. */
export const LLink = forwardRef<HTMLAnchorElement, Props>(function LLink({ to, params, ...rest }, ref) {
  const locale = useLocale();
  const target = to === "/" ? "/{-$lang}" : `/{-$lang}${to}`;
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Link ref={ref} {...(rest as any)} to={target as any} params={{ ...params, lang: langParam(locale) } as any} />
  );
});
