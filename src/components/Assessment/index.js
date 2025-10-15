import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {MdError} from 'react-icons/md'

import QuestionsContext from '../../context/QuestionsContext'
import Header from '../Header'

import './index.css'

const status = {
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Assessment extends Component {
  state = {
    presentStatus: status.loading,
    questionsArray: [],
    questionNumber: 1,
    timeLeft: 600,
    questionsAnsweredList: [],
  }

  componentDidMount() {
    this.getQstAndAnsDetails()
    this.timerId = setInterval(() => {
      this.setState(i => ({timeLeft: i.timeLeft - 1}))
    }, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  onSuccessCall = data => {
    this.setState({
      questionsArray: data.questions,
      presentStatus: status.success,
    })
    const {addingQAndAArray} = this.context
    addingQAndAArray(data.questions)
  }

  onFailureCall = () => {
    this.setState({presentStatus: status.failure})
  }

  getQstAndAnsDetails = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/assess/questions'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    try {
      const response = await fetch(url, options)
      const data = await response.json()
      console.log(data)
      if (response.ok) {
        this.onSuccessCall(data)
      } else {
        this.onFailureCall()
      }
    } catch (e) {
      console.log(`Error: ${e.error_msg}`)
    }
  }

  onClickedRetryBtn = () => {
    this.getQstAndAnsDetails()
  }

  loadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#263868" height={50} width={50} />
    </div>
  )

  failureView = () => (
    <div className="failure-container">
      <div className="cardlu-container">
        <img
          src="https://res.cloudinary.com/dnxaaxcjv/image/upload/v1747415765/Group_7519_xmbeep.png"
          alt="failure view"
          className="failure-image"
        />
        <h1 className="oops">Oops! Something went wrong</h1>
        <p className="text">We are having some trouble</p>
        <button
          type="button"
          className="retry-btn"
          onClick={this.onClickedRetryBtn}
        >
          Retry
        </button>
      </div>
    </div>
  )

  optionsView = () => (
    <QuestionsContext.Consumer>
      {value => {
        const {userInteractedDetails, userInteraction} = value
        const {questionsArray, questionNumber} = this.state
        const presentQuestionDetails = questionsArray[questionNumber - 1]
        let userSelectedOptionId
        if (userInteractedDetails.length > 0) {
          const userSelectedOptionArray = userInteractedDetails.filter(
            i => i.questionId === presentQuestionDetails.id,
          )
          if (userSelectedOptionArray.length === 1) {
            userSelectedOptionId = userSelectedOptionArray[0].selectedId
          }
        }
        const onClickedOptBtn = event => {
          const {questionsAnsweredList} = this.state
          userInteraction({
            questionId: presentQuestionDetails.id,
            selectedId: event.target.id,
          })
          this.setState({
            questionsAnsweredList: [
              ...questionsAnsweredList,
              presentQuestionDetails.id,
            ],
          })
        }
        const onChangingOption = event => {
          const {questionsAnsweredList} = this.state
          userInteraction({
            questionId: presentQuestionDetails.id,
            selectedId: event.target.value,
          })
          this.setState({
            questionsAnsweredList: [
              ...questionsAnsweredList,
              presentQuestionDetails.id,
            ],
          })
        }
        if (
          presentQuestionDetails.options_type === 'DEFAULT' &&
          presentQuestionDetails.options.length === 4
        ) {
          return (
            <ul className="options-container">
              {presentQuestionDetails.options.map(i => (
                <li className="list-item" key={i.id}>
                  <button
                    id={i.id}
                    type="button"
                    className={`option-btn ${
                      userSelectedOptionId === i.id && 'selected-option'
                    }`}
                    onClick={onClickedOptBtn}
                  >
                    {i.text[0].toUpperCase() + i.text.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          )
        }
        if (
          presentQuestionDetails.options_type === 'DEFAULT' &&
          presentQuestionDetails.options.length === 2
        ) {
          const orderedList = [
            presentQuestionDetails.options[1],
            presentQuestionDetails.options[0],
          ]
          return (
            <ul className="options-container">
              {orderedList.map(i => (
                <li className="list-item" key={i.id}>
                  <button
                    id={i.id}
                    type="button"
                    className={`option-btn ${
                      userSelectedOptionId === i.id && 'selected-option'
                    }`}
                    onClick={onClickedOptBtn}
                  >
                    {i.text[0].toUpperCase() + i.text.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          )
        }
        if (presentQuestionDetails.options_type === 'IMAGE') {
          return (
            <ul className="options-container">
              {presentQuestionDetails.options.map(i => (
                <li className="list-item" key={i.id}>
                  <button
                    id={i.id}
                    type="button"
                    className={`img-btn ${
                      userSelectedOptionId === i.id && 'selected-img-option'
                    }`}
                    onClick={onClickedOptBtn}
                  >
                    <img
                      id={i.id}
                      src={i.image_url}
                      alt={i.text}
                      className="btn-img"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )
        }
        if (
          !userInteractedDetails.find(
            i => i.questionId === presentQuestionDetails.id,
          )
        ) {
          userInteraction({
            questionId: presentQuestionDetails.id,
            selectedId: presentQuestionDetails.options[0].id,
          })
        }
        let optionValue = presentQuestionDetails.options[0].id
        if (userInteractedDetails.length > 0) {
          const filteredList = userInteractedDetails.filter(
            i => i.questionId === presentQuestionDetails.id,
          )
          if (filteredList.length === 1) {
            optionValue = filteredList[0].selectedId
          }
        }
        return (
          <select
            className="select-container"
            value={optionValue}
            onChange={onChangingOption}
          >
            {presentQuestionDetails.options.map(i => (
              <option
                value={i.id}
                key={i.id}
                className={
                  userSelectedOptionId === i.id ? 'selected-select-option' : ''
                }
              >
                {i.text}
              </option>
            ))}
          </select>
        )
      }}
    </QuestionsContext.Consumer>
  )

  onClickedNxtBtn = () => {
    this.setState(i => ({
      questionNumber: i.questionNumber + 1,
    }))
  }

  onClickedMiniBtn = event => {
    this.setState({questionNumber: parseInt(event.target.textContent)})
  }

  successView = () => (
    <QuestionsContext.Consumer>
      {value => {
        const {userInteractedDetails, changingResultView, toChangeTimeTaken} =
          value
        const {
          questionNumber,
          questionsArray,
          timeLeft,
          questionsAnsweredList,
        } = this.state
        const presentQuestionDetails = questionsArray[questionNumber - 1]
        const btnsList = []
        let btnValue = 1
        questionsArray.forEach(i => {
          btnsList.push({id: i.id, btnValue})
          btnValue += 1
        })
        const {history} = this.props
        const min = parseInt(timeLeft / 60)
        const sec = timeLeft % 60
        if (timeLeft === 0) {
          clearInterval(this.timerId)
          history.replace('/results')
        }
        const onClickedSubmit = () => {
          changingResultView(true)
          toChangeTimeTaken(600 - timeLeft)
          history.replace('/results')
        }
        const userInteractedQuesList = []
        userInteractedDetails.forEach(i =>
          userInteractedQuesList.push(i.questionId),
        )
        return (
          <div className="assessment-container">
            <div className="left-container">
              <div className="qst-options-container">
                <p className="question-para">
                  {questionNumber}. {presentQuestionDetails.question_text}
                </p>
                <hr className="hr-line" />
                {this.optionsView()}
              </div>
              <div className="btn-msg-cont">
                {presentQuestionDetails.options_type === 'SINGLE_SELECT' && (
                  <div className="msg-cont">
                    <MdError className="icon" />
                    <p>First option is selected by default</p>
                  </div>
                )}
                {questionNumber !== questionsArray.length && (
                  <button
                    type="button"
                    className="nxt-qst-btn"
                    onClick={this.onClickedNxtBtn}
                  >
                    Next Question
                  </button>
                )}
              </div>
            </div>
            <div className="right-container">
              <div className="timer-container">
                <p>Time Left</p>
                <p className="timer">
                  00:{String(min).padStart(2, '0')}:
                  {String(sec).padStart(2, '0')}
                </p>
              </div>
              <div className="all-qst-sbt-btn-container">
                <div className="upper-part-container">
                  <div className="ans-unans-count-container">
                    <div className="ans-count-container">
                      <p className="ans-count">
                        {userInteractedDetails.length}
                      </p>
                      <p className="cont-text">Answered Questions</p>
                    </div>
                    <div className="unans-count-container">
                      <p className="unans-count">
                        {questionsArray.length - userInteractedDetails.length}
                      </p>
                      <p className="cont-text">Unanswered Questions</p>
                    </div>
                  </div>
                  <hr className="hr-line1" />
                  <div className="qst-container">
                    <h1 className="questions-heading">
                      Questions ({questionsArray.length})
                    </h1>
                    <ul className="btns-cont">
                      {btnsList.map(i => (
                        <li className="mini-btn-list-item" key={i.id}>
                          <button
                            className={`mini-btn ${
                              questionNumber === i.btnValue && 'clicked-qst-btn'
                            } ${
                              userInteractedQuesList.includes(i.id) &&
                              'selected-mini-btn'
                            }`}
                            type="button"
                            onClick={this.onClickedMiniBtn}
                          >
                            {i.btnValue}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <button
                  type="button"
                  className="sbt-btn"
                  onClick={onClickedSubmit}
                >
                  Submit Assessment
                </button>
              </div>
            </div>
          </div>
        )
      }}
    </QuestionsContext.Consumer>
  )

  renderFinalView = () => {
    const {presentStatus} = this.state
    switch (presentStatus) {
      case 'LOADING':
        return this.loadingView()
      case 'SUCCESS':
        return this.successView()
      case 'FAILURE':
        return this.failureView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header timerId={this.timerId} />
        {this.renderFinalView()}
      </>
    )
  }
}

Assessment.contextType = QuestionsContext

export default Assessment
