import Link from "next/link";
import { getStories } from "@/app/api";
import DeleteButton from "@/components/DeleteButton";

export default async function StoriesPage() {
    const stories = await getStories();
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">All Stories</h1>
            <Link href="/create-story" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">
                Create Story
            </Link>
            <ul className="mt-4">
                {stories.map((story) => (
                    <li key={story.id} className="mb-2 border p-2 rounded shadow">
                        <p className="font-semibold">{story.authorName}</p>
                        <p className="text-sm text-gray-600 mb-1">{story.content}</p>
                        <div className="flex gap-2">
                            <Link href={`/${story.id}/getById`} className="text-blue-500 hover:underline">View</Link>
                            <Link href={`/${story.id}/update`} className="text-green-500 hover:underline">Edit</Link>
                            <DeleteButton id={story.id} />
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
