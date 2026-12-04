import type { Metadata } from "next";
import { DiscoverClient } from "@/components/discover/DiscoverClient";

export const metadata: Metadata = {
  title: "Discover Opportunities & Gallery",
  description:
    "Explore InteractUp's active initiatives, public speaking battles, Connect Circles, Blueprint Syndicate startups, and speaker archives.",
};

export default function DiscoverPage() {
  return <DiscoverClient />;
}
