import { redirect } from "next/navigation";

export default function LegacyGuestBlogPage() {
  redirect("/blog");
}
