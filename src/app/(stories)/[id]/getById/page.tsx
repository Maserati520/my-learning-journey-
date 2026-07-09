import Link from "next/link";
import { getStory } from "@/app/api";

export default async function StoryDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const story = await getStory(id);

    return (
        <div className="p-4 max-w-md">
            <h1 className="text-2xl font-bold mb-2">{story.authorName}</h1>
            <p className="text-gray-700 mb-4">{story.content}</p>
            <div className="flex gap-3">
                <Link href={`/${id}/update`} className="bg-green-500 text-white px-4 py-2 rounded">Edit</Link>
                <Link href="/get-all-stories" className="text-blue-500 hover:underline self-center">Back</Link>
            </div>
        </div>
    );
}
