import React from 'react'

const QuestionsContext = React.createContext({
  questionsAndAnswersArray: [],
  addingQAndAArray: () => {},
  issubmitted: false,
  changingResultView: () => {},
  userInteractedDetails: [],
  userInteraction: () => {},
  timeTaken: 0,
  toChangeTimeTaken: () => {},
  resetAll: () => {},
})

export default QuestionsContext
