import NoteList from '../NoteList/NoteList.tsx';
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import * as React from 'react';
import { useState } from 'react';
import {
  createNote,
  deleteNote,
  fetchNotes,
} from '../../services/noteService.ts';
import Pagination from '../Pagination/Pagination.tsx';
import css from './App.module.css';
import Modal from '../Modal/Modal.tsx';
import SearchBox from '../SearchBox/SearchBox.tsx';
import { useDebouncedCallback } from 'use-debounce';
import NoteForm from '../NoteForm/NoteForm.tsx';
import ErrorMessage from '../ErrorMessage/ErrorMessage.tsx';
import type { NewNote } from '../../types/note.ts';
import toast from 'react-hot-toast';
import Loader from '../Loader/Loader.tsx';
import axios from 'axios';

function App() {
  const queryClient = useQueryClient();

  const [search, setSearch] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [openModal, setOpenModal] = useState(false);

  const { data, isLoading, isFetching, isError } = useQuery({
    queryKey: ['notes', search, currentPage],
    queryFn: () => {
      return fetchNotes(search, currentPage);
    },
    placeholderData: keepPreviousData,
  });

  const handleChange = useDebouncedCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(event.target.value);
      setCurrentPage(1);
    },
    1000
  );

  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      setOpenModal(false);
      toast.success('Note was successfully created!');
    },
    onError: (error) => {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message || error.message
        : error.message;
      toast.error(message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      toast.success('Note was successfully deleted!');
    },
    onError: (error) => {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message || error.message
        : error.message;
      toast.error(message);
    },
  });

  const handleSubmit = (newNote: NewNote) => {
    createMutation.mutate(newNote);
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox
          defaultValue={search}
          onChange={(event) => handleChange(event)}
        />
        {data && data.totalPages > 1 && (
          <Pagination
            totalPages={data.totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
        <button
          className={css.button}
          onClick={() => setOpenModal(true)}
          disabled={isFetching}
        >
          Create note +
        </button>
      </header>
      {isError && <ErrorMessage />}
      {(isLoading || isFetching) && <Loader />}
      {!isFetching && data?.notes.length === 0 && <p>No notes found</p>}
      {data && data?.notes.length > 0 && (
        <NoteList notes={data.notes} onDelete={handleDelete} />
      )}
      {openModal && (
        <Modal onClose={() => setOpenModal(false)}>
          <NoteForm
            onClose={() => setOpenModal(false)}
            onSubmit={handleSubmit}
            isSubmitting={createMutation.isPending}
          />
        </Modal>
      )}
    </div>
  );
}

export default App;
