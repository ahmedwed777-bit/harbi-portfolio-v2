import { redirect } from "next/navigation";

// Keep the current public portfolio intact while its pages are migrated to React in stages.
export default function Home() {
  redirect("/html/index.html");
}
