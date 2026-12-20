import ModulesLayout from "../../ui/ModulesLayout";
import NoContentDisplayed from "../../ui/NoContentDisplayed";
import { content } from "../../data/content";

export default function VisualDebugging() {
  const pageContent = content.find((item) => item.id === 3) ;

  return (
    <>
      {pageContent ? (
        <ModulesLayout content={pageContent} sectionLabel="Interactive comparison">
          <div> </div>
        </ModulesLayout>
      ) : (
        <NoContentDisplayed />
      )} 
    </>
  )
}