import {Link} from 'react-router-dom'

import Header from '../Header'
import QuestionsContext from '../../context/QuestionsContext'

import './index.css'

const Home = () => (
  <QuestionsContext.Consumer>
    {value => {
      const {changingResultView, resetAll} = value
      const onClickedStBtn = () => {
        changingResultView(false)
        resetAll()
      }
      return (
        <>
          <Header />
          <div className="home-container">
            <div className="instructions-img-container">
              <div className="instructions-container">
                <h1 className="instructions-heading">Instructions</h1>
                <ol className="ordered-list-container">
                  <li>
                    <span className="span-element">Total Questions:</span> 10
                  </li>
                  <li>
                    <span className="span-element">Types of Questions:</span>{' '}
                    MCQs
                  </li>
                  <li>
                    <span className="span-element">Duration:</span> 10 Mins
                  </li>
                  <li>
                    <span className="span-element">Marking Scheme:</span> Every
                    Correct response, get 1 mark
                  </li>
                  <li>
                    All the progress will be lost, if you reload during the
                    assessment
                  </li>
                </ol>
                <Link to="/assessment">
                  <button
                    type="button"
                    className="start-ass-btn"
                    onClick={onClickedStBtn}
                  >
                    Start Assessment
                  </button>
                </Link>
              </div>
              <img
                src="https://res.cloudinary.com/dnxaaxcjv/image/upload/v1746535527/Group_oatpto.png"
                alt="assessment"
                className="assessment-img"
              />
            </div>
          </div>
        </>
      )
    }}
  </QuestionsContext.Consumer>
)

export default Home
