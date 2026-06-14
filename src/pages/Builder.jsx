import { usePageStore } from "../store/pageStore";
import PageRenderer from "../renderer/PageRenderer";

export default function Builder() {
  const page = usePageStore(
    (state) => state.page
  );

  return (
    <div>
      <PageRenderer page={page} />
    </div>
  );
}