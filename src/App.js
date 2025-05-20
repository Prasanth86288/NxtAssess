import {Component} from 'react'
import {Switch, Route} from 'react-router-dom'

import './App.css'

import Login from './components/Login'
import Home from './components/Home'
import Assessment from './components/Assessment'
import ProtectedRoute from './components/ProtectedRoute'
import Results from './components/Results'
import QuestionsContext from './context/QuestionsContext'
import NotFound from './components/NotFound'

class App extends Component {
  state = {
    questionsAndAnswersArray: [],
    issubmitted: false,
    userInteractedDetails: [],
    timeTaken: 0,
  }

  addingQAndAArray = dataArray => {
    this.setState({questionsAndAnswersArray: dataArray})
  }

  changingResultView = booleanValue => {
    this.setState({issubmitted: booleanValue})
  }

  userInteraction = obj => {
    const {userInteractedDetails} = this.state
    const found = userInteractedDetails.find(
      i => i.questionId === obj.questionId,
    )
    if (found) {
      this.setState({
        userInteractedDetails: userInteractedDetails.map(i =>
          i.questionId === obj.questionId
            ? {...i, selectedId: obj.selectedId}
            : i,
        ),
      })
    } else {
      this.setState({userInteractedDetails: [...userInteractedDetails, obj]})
    }
  }

  toChangeTimeTaken = val => {
    this.setState({timeTaken: val})
  }

  resetAll = () => {
    this.setState({userInteractedDetails: [], timeTaken: 0})
  }

  render() {
    const {
      questionsAndAnswersArray,
      issubmitted,
      userInteractedDetails,
      timeTaken,
    } = this.state
    return (
      <QuestionsContext.Provider
        value={{
          questionsAndAnswersArray,
          issubmitted,
          userInteractedDetails,
          timeTaken,
          addingQAndAArray: this.addingQAndAArray,
          changingResultView: this.changingResultView,
          userInteraction: this.userInteraction,
          toChangeTimeTaken: this.toChangeTimeTaken,
          resetAll: this.resetAll,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/assessment" component={Assessment} />
          <ProtectedRoute exact path="/results" component={Results} />
          <Route component={NotFound} />
        </Switch>
      </QuestionsContext.Provider>
    )
  }
}

export default App
