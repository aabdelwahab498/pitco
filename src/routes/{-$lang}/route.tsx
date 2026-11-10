import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";

/** Optional language segment: "/" = Arabic (default), "/en" = English. */
export const Route = createFileRoute("/{-$lang}")({
  beforeLoad: ({ params }) => {
    if (params.lang !== undefined && params.lang !== "en") throw notFound();
  },
  component: Outlet,
});
