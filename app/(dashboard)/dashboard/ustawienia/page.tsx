import { verifySession } from "@/lib/dal";
import { redirect } from "next/navigation";
export default async function Settings() {
	await verifySession();
	redirect("/dashboard/ustawienia/profil");
	return "";
}
