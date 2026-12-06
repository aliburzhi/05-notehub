import css from './NoteForm.module.css';

import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from 'formik';
import * as Yup from 'yup';
import type { NewNote } from '../../types/note.ts';

interface NoteFormProps {
  onClose: () => void;
  isSubmitting: boolean;
  onSubmit: (values: NewNote) => void;
}

const initialValues: NewNote = {
  title: '',
  tag: 'Todo',
  content: '',
};

const NoteFormSchema = Yup.object().shape({
  title: Yup.string()
    .min(3, 'Min title length 3')
    .max(50, 'Max title length 50')
    .required('Title is required'),
  content: Yup.string().max(500, 'Max content length 500'),
  tag: Yup.string()
    .oneOf(
      ['Todo', 'Work', 'Personal', 'Meeting', 'Shopping'],
      'Invalid tag value'
    )
    .required('Tag is required'),
});

function NoteForm({ onClose, onSubmit, isSubmitting }: NoteFormProps) {
  const handleSubmit = (values: NewNote, actions: FormikHelpers<NewNote>) => {
    onSubmit(values);
    actions.resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={NoteFormSchema}
    >
      <Form className={css.form}>
        <div className={css.formGroup}>
          <label htmlFor="title">Title</label>
          <Field id="title" type="text" name="title" className={css.input} />
          <ErrorMessage name="title" component="span" className={css.error} />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="content">Content</label>
          <Field
            as="textarea"
            id="content"
            name="content"
            rows={8}
            className={css.textarea}
          />
          <ErrorMessage name="content" component="span" className={css.error} />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="tag">Tag</label>
          <Field as="select" id="tag" name="tag" className={css.select}>
            <option value="Todo">Todo</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Meeting">Meeting</option>
            <option value="Shopping">Shopping</option>
          </Field>
          <ErrorMessage name="tag" component="span" className={css.error} />
        </div>

        <div className={css.actions}>
          <button type="button" className={css.cancelButton} onClick={onClose}>
            Cancel
          </button>
          <button
            type="submit"
            className={css.submitButton}
            disabled={isSubmitting}
          >
            Create note
          </button>
        </div>
      </Form>
    </Formik>
  );
}

export default NoteForm;
