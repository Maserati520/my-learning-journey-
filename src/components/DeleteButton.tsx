"use client";
import { useRouter } from "next/navigation";
import { deleteStory } from "@/app/api";

export default function DeleteButton({ id }: { id: string }) {
    const router = useRouter();

    const handleDelete = async () => {
        if (!confirm("Delete this story?")) return;
        await deleteStory(id);
        router.refresh();
    };

    return (
        <button onClick={handleDelete} className="text-red-500 hover:underline">
            Delete
        </button>
    );
}
