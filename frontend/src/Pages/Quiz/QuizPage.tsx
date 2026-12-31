import QuizDataList from './components/QuizDataList'
import PageLayout from '../../Components/Page/PageLayout'

export default function QuizPage() {
  return (
    <PageLayout
      title='Zarządzaj quizami'
      description='Twórz, edytuj i zarządzaj quizami edukacyjnymi'
    >
      <QuizDataList />
    </PageLayout>
  )
}
