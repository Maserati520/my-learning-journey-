import { CreateStoryDTO, Story } from "./story";

const Base_URL = "https://sms-express-app-1-production-a843.up.railway.app/api/stories";
//GET all
export const getStories = async (): Promise<Story[]> => {
    const res = await fetch(Base_URL);
    return res.json();
}
//get one
export const getStory = async (id: string): Promise<Story> => {
    const res = await fetch(`${Base_URL}/${id}`);
    return res.json();
}
//post
export const createStory = async (data: CreateStoryDTO): Promise<Story> => {
    const res = await fetch(Base_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
    return res.json();
}
//PUT
export const updateStory = async (id: string, data: CreateStoryDTO): Promise<Story> => {
    const res = await fetch(`${Base_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
    return res.json();
}
//DELETE
export const deleteStory = async (id: string): Promise<void> => {
    await fetch(`${Base_URL}/${id}`, {
        method: "DELETE"
    });
}
