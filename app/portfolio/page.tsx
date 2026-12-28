import { redirect } from "next/navigation";

// Projects moved to /projects; keep the old URL working.
export default function Portfolio() {
  redirect("/projects");
}
