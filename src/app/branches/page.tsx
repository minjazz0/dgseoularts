import { redirect } from "next/navigation";

export default function BranchesPage() {
    // Directly redirect to daegu branch as the default view
    redirect("/branches/daegu");
}
