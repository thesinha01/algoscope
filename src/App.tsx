import { Routes, Route } from 'react-router-dom'
import TopNav from './components/TopNav'
import Landing from './pages/Landing'
import LearnRedirect from './pages/LearnRedirect'
import QuestionPage from './pages/QuestionPage'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="*"
          element={
            <div style={{
              display: 'grid',
              gridTemplateRows: '56px 1fr',
              gridTemplateColumns: '260px 1fr',
              gridTemplateAreas: '"nav nav" "side main"',
              minHeight: '100vh',
            }}>
              <TopNav />
              <Routes>
                <Route path="/learn" element={<LearnRedirect />} />
                <Route path="/learn/:slug" element={<QuestionPage />} />
              </Routes>
            </div>
          }
        />
      </Routes>
    </>
  )
}
