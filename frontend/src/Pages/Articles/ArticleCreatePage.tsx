import CustomAlert from "../../Components/Alerts/CustomAlert";
import ArticleCreateForm from "./components/forms/create/ArticleCreateForm";
import { useArticleCreateForm } from "./components/forms/create/useArticleCreateForm";

export default function CreateArticlePage() {
  const { mutation, alert, submitArticle } = useArticleCreateForm()

  return (
    <>
      <ArticleCreateForm
        mutation={mutation}
        submitArticle={submitArticle}
      />
      <CustomAlert {...alert} />
    </>
  )
}