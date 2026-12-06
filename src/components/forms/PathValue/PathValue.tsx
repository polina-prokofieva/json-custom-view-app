import { FC } from 'react';

import styles from './PathValue.module.scss';

type Props = {
  path: string[];
};

export const PathValue: FC<Props> = ({ path }) => {
  return (
    <div className={styles.PathValue}>
      {path.map((item) => (
        <span key={item}>{item}.</span>
      ))}
    </div>
  );
};
