import api from "./api";

export type Commercial = {
    id: number;
    name: string;
    email: string;
    phone: string;
};

// Get Commercials
export async function getCommercials(): Promise<Commercial[]> {
    const response = await api.get<Commercial[]>("/Commercial/protected");
    return response.data; 
}

// Create Commercial
export async function createCommercial(commercial: Omit<Commercial, "id">): Promise<Commercial> {
    const response = await api.post<Commercial>("/Commercial", commercial); 
    return response.data;
}

// Update commercial 
export async function updateCommercial(commercial: Commercial): Promise<Commercial> {
    const response = await api.put<Commercial>("/Commercial", commercial); 
    return response.data;
}

// Delete commercial
export async function deleteCommercial(id: number): Promise<void> {
  await api.delete(`/Commercial/${id}`);
}
