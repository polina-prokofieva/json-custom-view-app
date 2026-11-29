import { FC, MouseEvent } from "react";

import styles from './ClearFieldButton.module.scss';

type Props = {
  handleReset: () => void;
};

export const ClearFieldButton: FC<Props> = ({ handleReset }) => {
  const handleClick = (evt: MouseEvent<HTMLButtonElement>) => {
    evt.stopPropagation();
    handleReset();
  }

  return (
    <button
      type='button'
      className={styles.resetButton}
      aria-label='Reset root'
      data-tooltip='Reset root'
      onClick={handleClick}
    >
      <svg viewBox='0 0 16 16' width='14' height='14' aria-hidden='true'>
        <path
          d='M3 3l10 10M13 3L3 13'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
        />
      </svg>
    </button>
  );
}
