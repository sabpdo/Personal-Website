import { redirect } from "next/navigation";

// The resume opens as an overlay in the room; direct links land there.
export default function Resume() {
  redirect("/#resume");
}
