import css from './SearchBox.module.css';

interface SearchBoxProps {
  defaultValue: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

function SearchBox({ defaultValue, onChange }: SearchBoxProps) {
  return (
    <input
      className={css.input}
      type="text"
      placeholder="Search notes"
      defaultValue={defaultValue}
      onChange={onChange}
    />
  );
}

export default SearchBox;
