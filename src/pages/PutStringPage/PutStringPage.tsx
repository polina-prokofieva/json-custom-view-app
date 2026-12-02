import { FC, FormEvent, useState, ChangeEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PutJsonLayout from '../../layouts/PutJsonLayout/PutJsonLayout';
import { useJsonStore } from '../../store/useJsonStore';
import { useRenderStore } from '../../store/useRenderStore';
import { ErrorMessages } from '../../components/ErrorMessages/ErrorMessages';
import { FullViewState, getReturnedJson } from '../../utils/navigationState';
import styles from './PutStringPage.module.scss';

const PutStringPage: FC = () => {
  const saveMainJson = useJsonStore((state) => state.saveMainJson);
  const returnedJson = getReturnedJson(useLocation().state);
  const [jsonValue, setJsonValue] = useState<string>(returnedJson ?? '');
  const renderErrors = useRenderStore((state) => state.errors);
  const navigate = useNavigate();
  const formName = 'jsonString';

  // Errors are shown only when the page was opened again after a JSON error.
  const dataErrors = returnedJson !== null
    ? renderErrors.filter(({ type }) => type === 'data')
    : [];

  const handleSubmit = async (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();

    const isSaved = await saveMainJson(jsonValue);
    if (isSaved) {
      const state: FullViewState = { source: 'string' };
      navigate(`/${PROJECT_NAME}/full-view`, { state });
    }
  };

  const textareaChangedHandler = (evt: ChangeEvent<HTMLTextAreaElement>) => {
    evt.preventDefault();
    setJsonValue(evt.target.value);
  };

  return (
    <PutJsonLayout
      name={formName}
      title='Insert Json here'
      readyToRender={!!jsonValue.length}
      handleSubmit={handleSubmit}
    >
      <>
        <ErrorMessages errors={dataErrors} />
        <textarea
          name={formName}
          id={formName}
          className={styles.textarea}
          cols={100}
          rows={5}
          onChange={textareaChangedHandler}
          value={jsonValue}
        />
      </>
    </PutJsonLayout>
  );
};

export default PutStringPage;
