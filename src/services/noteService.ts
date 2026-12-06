import type { NewNote, Note } from '../types/note.ts';
import api from '../api/axios/axios.ts';

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export async function fetchNotes(search: string, page: number) {
  const response = await api.get<FetchNotesResponse>('/notes', {
    params: {
      search,
      page: page,
      perPage: 12,
    },
  });

  return response.data;
}

export async function createNote({ title, content, tag }: NewNote) {
  const response = await api.post<Note>('/notes', {
    title,
    content,
    tag,
  });

  return response.data;
}

export async function deleteNote(id: string) {
  const response = await api.delete<Note>(`/notes/${id}`);

  return response.data;
}
