"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getStory, updateStory } from "@/app/api";

export default function UpdateStoryPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const [id, setId] = useState("");
    const [form, setForm] = useState({ authorName: "", content: "" });

    useEffect(() => {
        params.then(({ id }) => {
            setId(id);
            getStory(id).then((story) => setForm({ authorName: story.authorName, content: story.content }));
        });
    }, [params]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await updateStory(id, form);
        router.push("/get-all-stories");
    };

    return (
        <div className="p-4 max-w-md">
            <h1 className="text-2xl font-bold mb-4">Edit Story</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                    className="border p-2 rounded"
                    placeholder="Author Name"
                    value={form.authorName}
                    onChange={(e) => setForm({ ...form, authorName: e.target.value })}
                    required
                />
                <textarea
                    className="border p-2 rounded"
                    placeholder="Content"
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    required
                />
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
                    Update
                </button>
            </form>
        </div>
    );
}
