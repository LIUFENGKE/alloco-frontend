import type { Metadata } from "next";
import ResourceBrowser from "./resource-browser";

export const metadata: Metadata = {
  title: "Resources | Alloco",
  description: "Market insight, product education, and legal documentation from Alloco.",
};

export default function ResourcesPage() {
  return <ResourceBrowser />;
}
