import { createFileRoute } from "@tanstack/react-router";
import { Encyclopedia } from "@/components/encyclopedia/shell";

export const Route = createFileRoute("/")({
  component: Encyclopedia,
});
