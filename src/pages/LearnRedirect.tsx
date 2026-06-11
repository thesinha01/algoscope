import { Navigate } from 'react-router-dom'
import { QUESTIONS } from '../data/questions'

export default function LearnRedirect() {
  return <Navigate to={`/learn/${QUESTIONS[0].slug}`} replace />
}
