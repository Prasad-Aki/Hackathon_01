import type { Metadata } from "next";
import { ImmersionClient } from "@/components/immersion/ImmersionClient";

export const metadata: Metadata = {
  title: "University Immersion Program — New Delhi",
  description:
    "Customizable 2–7 day experiential learning immersion in New Delhi for universities, Deans, IQAC, and Placement Cells. Includes pedagogy, 10 mind games, and cohort budget estimator.",
};

export default function ImmersionPage() {
  return <ImmersionClient />;
}
