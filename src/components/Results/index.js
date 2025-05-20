import Header from '../Header'
import QuestionsContext from '../../context/QuestionsContext'

import './index.css'

const Results = props => (
  <QuestionsContext.Consumer>
    {value => {
      const {
        issubmitted,
        changingResultView,
        questionsAndAnswersArray,
        userInteractedDetails,
        timeTaken,
        resetAll,
      } = value
      const min = parseInt(timeTaken / 60)
      const sec = timeTaken % 60
      const correctAnswersIdList = []
      questionsAndAnswersArray.forEach(i =>
        i.options.map(
          j => j.is_correct === 'true' && correctAnswersIdList.push(j.id),
        ),
      )
      let score = 0
      if (userInteractedDetails.length > 0) {
        userInteractedDetails.forEach(i => {
          if (correctAnswersIdList.includes(i.selectedId)) {
            score += 1
          }
        })
      }
      const {history} = props
      const onClickedReatBtn = () => {
        changingResultView(false)
        resetAll()
        history.replace('/assessment')
      }
      return (
        <>
          <Header />
          {!issubmitted ? (
            <div className="results-container">
              <div className="card-container">
                <img
                  src="https://res.cloudinary.com/dnxaaxcjv/image/upload/v1747635195/calender_1_1_tfeqjb.png"
                  alt="time up"
                  className="results-img-time-up"
                />
                <h1 className="time-is-up">Time is up!</h1>
                <p className="text">
                  You did not complete the assessment within the time.
                </p>
                <div className="your-score">
                  <p>Your Score:</p>
                  <p className="score-spann-ele">{score}</p>
                </div>
                <button
                  className="reattempt-btn"
                  type="button"
                  onClick={onClickedReatBtn}
                >
                  Reattempt
                </button>
              </div>
            </div>
          ) : (
            <div className="results-container">
              <div className="card-container">
                <img
                  src="https://res.cloudinary.com/dnxaaxcjv/image/upload/v1747632001/Asset_2_1_fa3dfs.png"
                  alt="submit"
                  className="results-img-sub"
                />
                <h1 className="congrats">
                  Congrats! You completed the assessment.
                </h1>
                <div className="time-taken">
                  <p>Time Taken:</p>
                  <p className="time-spann-ele">
                    00:{String(min).padStart(2, '0')}:
                    {String(sec).padStart(2, '0')}
                  </p>
                </div>
                <div className="your-score">
                  <p>Your Score:</p>
                  <p className="score-spann-ele">{score}</p>
                </div>
                <button
                  className="reattempt-btn"
                  type="button"
                  onClick={onClickedReatBtn}
                >
                  Reattempt
                </button>
              </div>
            </div>
          )}
        </>
      )
    }}
  </QuestionsContext.Consumer>
)

export default Results
