import axios from "axios";
import type { newNoteBody, Note } from "../types/note";

interface fetchNotesResponse {
  notes: Note[];
  search: string;
  perPage: number;
  totalPages: number;
}
const API_TOKEN = import.meta.env.VITE_NOTEHUB_TOKEN;
const ENDPOINT = {
  NOTES: "/notes",
};

const api = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    Authorization: `Bearer ${API_TOKEN}`,
  },
});

export async function fetchNotes(
  searchQuery: string,
  page: number,
): Promise<fetchNotesResponse> {
  const { data } = await api.get<fetchNotesResponse>(ENDPOINT.NOTES, {
    params: {
      page,
      perPage: 12,
      search: searchQuery,
    },
  });
  return data;
}

export async function createNote(newNote: newNoteBody): Promise<Note> {
  const { data } = await api.post<Note>(ENDPOINT.NOTES, newNote);
  return data;
}

export async function deleteNote(id: string): Promise<Note> {
  const { data } = await api.delete<Note>(ENDPOINT.NOTES + `/${id}`);
  return data;
}
