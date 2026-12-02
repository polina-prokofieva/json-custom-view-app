import { FC } from 'react';

import styles from './ErrorMessages.module.scss';

type Props = {
  errors: { message: string }[];
};

export const ErrorMessages: FC<Props> = ({ errors }) => {
  if (!errors.length) return null;

  return (
    <div className={styles.ErrorMessages} role='alert'>
      {errors.map(({ message }, index) => (
        <div key={index} className={styles.message}>
          {message}
        </div>
      ))}
    </div>
  );
};
