import { redirect } from "next/navigation";

export default function LegacyHeliTrekkingPage() {
  redirect("/packages?type=trek");
}
