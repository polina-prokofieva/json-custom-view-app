import {
  ChangeEvent,
  KeyboardEvent,
  FC,
  useMemo,
  useRef,
  useState,
} from 'react';
import LabelWithDescription from '../LabelWithDescription/LabelWithDescription';
import styles from './PathField.module.scss';
import { useJsonStore } from '../../../store/useJsonStore';
import { ClearFieldButton } from '../ClearFieldButton/ClearFieldButton';

interface Props {
  name: string;
  value: string[];
}

const PathField: FC<Props> = ({ name, value = [] }) => {
  const updateSettings = useJsonStore((state) => state.updateSettings);

  const [path, setPath] = useState(value);
  const [current, setCurrent] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const isResetAvailable = useMemo(() => !!(path.length || current.length), [
    path,
    current,
  ]);

  const handleReset = () => {
    setCurrent('');
    setPath([]);
    updateSettings({ [name]: [] });
    inputRef.current?.focus();
  };

  const handleChange = (evt: ChangeEvent<HTMLInputElement>) => {
    setCurrent(evt.target.value);
  };

  const handleKeyDown = (evt: KeyboardEvent<HTMLInputElement>) => {
    if (evt.key === 'Enter' && current.length) {
      const updated = [...path, current];
      setPath(updated);
      updateSettings({ [name]: updated });
      setCurrent('');
    }
  };

  return (
    <div className={styles.PathField}>
      <LabelWithDescription name={name} />
      <div
        className={styles.inputBox}
        onClick={() => inputRef.current?.focus()}
      >
        {path && path.length ? (
          <PathValue path={path} />
        ) : null}
        <input
          ref={inputRef}
          type='text'
          name={name}
          id={name}
          value={current}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        {isResetAvailable && <ClearFieldButton handleReset={handleReset} />}
      </div>
    </div>
  );
};

interface PathValueProps {
  path: string[];
}

const PathValue: FC<PathValueProps> = ({ path }) => {
  return (
    <div className={styles.PathValue}>
      {path.map((item) => (
        <span key={item}>{item}.</span>
      ))}
    </div>
  );
};

export default PathField;
