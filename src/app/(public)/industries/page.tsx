import { permanentRedirect } from "next/navigation";

export default function RedirectToServices() {
  permanentRedirect("/services#industries");
}
