import api from "./api";
import type { paths } from "../../../types/schemas";

export type ProspectDTO = paths["/api/Prospect/protected"]["get"]["responses"][200]["content"]["application/json"][0];

export type ProspectForCreationDTO = NonNullable<paths["/api/Prospect"]["post"]["requestBody"]>["content"]["application/json"];

export type ProspectForEditDTO = NonNullable<paths["/api/Prospect"]["put"]["requestBody"]>["content"]["application/json"];

// get prospects
export async function getProspects(): Promise<ProspectDTO[]> {
    const response = await api.get<ProspectDTO[]>("/Prospect/protected");
    return response.data;
}

// create prospect
export async function createProspect(prospect: ProspectForCreationDTO) : Promise<ProspectDTO> {
    const response = await api.post<ProspectDTO>("/Prospect", prospect); 
    return response.data;
} 

// edit prospect
export async function editProspect(prospect: ProspectForEditDTO): Promise<ProspectDTO> {
    const response = await api.put<ProspectForEditDTO>("/Prospect", prospect); 
    return response.data;
}

// delete prospect
export async function deleteProspect(id: number): Promise<void> {
    await api.delete(`/Prospect/${id}`);
} 



