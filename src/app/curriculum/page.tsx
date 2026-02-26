import { redirect } from "next/navigation";

export default function CurriculumPage() {
    // Redirect to the default curriculum subject
    redirect("/curriculum/vocal");
}
