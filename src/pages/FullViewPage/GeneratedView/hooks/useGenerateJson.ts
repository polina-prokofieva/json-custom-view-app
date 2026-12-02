import { RefObject, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useJsonStore } from "../../../../store/useJsonStore";
import { generate, GenerateResultType } from "json-custom-view";
import { useRenderStore } from "../../../../store/useRenderStore";
import { getJsonSource, PutStringState } from "../../../../utils/navigationState";

type Params = {
  json: string;
  mainRef: RefObject<HTMLDivElement | null>;
};

const useGenerateJson = ({ json, mainRef }: Params): void => {
  const settings = useJsonStore((state) => state.settings);
  const update = useRenderStore((state) => state.update);
  const navigate = useNavigate();
  const source = getJsonSource(useLocation().state);

  useEffect(() => {
    const mainNode = mainRef.current;
    if (!mainNode) return;

    mainNode.innerHTML = '';
    const renderInfo: GenerateResultType = generate(json, mainNode, settings);
    update(renderInfo);

    if (renderInfo.errors.some((error) => error.type === 'data')) {
      if (source === 'string') {
        const state: PutStringState = { json };
        navigate(`/${PROJECT_NAME}/put-json-string`, { replace: true, state });
      } else {
        navigate(`/${PROJECT_NAME}/upload-json-file`, { replace: true });
      }
    }
  }, [json, mainRef, settings, update, navigate, source]);
};

export default useGenerateJson;
