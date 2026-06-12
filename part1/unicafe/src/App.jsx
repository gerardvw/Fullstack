import { useState } from 'react'

const GiveFeedbackHeader = () => <h1>give feedback</h1>

const StatisticsHeader = () => <h1>statistics</h1>

const StatisticLine = ({text, value, unit}) => {
  return (
    <>
      <tr>
        <td>{text}</td>
        <td>{value}{unit}</td>
      </tr>
    </>
  )
}

const Statistics = ({good, neutral, bad}) => {
  if (good == 0) {
    return (
      <>
        <div>No feedback given</div>
      </>
    )
  }
  else {
    return (
      <>
        <table>
          <tbody>
            <StatisticLine text="good" value={good}/>
            <StatisticLine text="neutral" value={neutral}/>
            <StatisticLine text="bad" value={bad}/>
            <StatisticLine text="all" value={good + neutral + bad}/>
            <StatisticLine text="average" value={(good + neutral + bad) / 3}/>
            <StatisticLine text="positive" value={good / (good + neutral + bad) * 100} unit=" %"/>
          </tbody>
        </table>
      </>
    )
  }
}

const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button>

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const setToGood = (newValue) => {
    console.log('newGoodValue', newValue)
    setGood(newValue)
  }

  const setToNeutral = (newValue) => {
    console.log('newNeutralValue', newValue)
    setNeutral(newValue)
  }

  const setToBad = (newValue) => {
    console.log('newBadValue', newValue)
    setBad(newValue)
  }
  
  return (
    <div>
      <GiveFeedbackHeader/>
      <Button onClick={() => setToGood(good + 1)} text="good"/>
      <Button onClick={() => setToNeutral(neutral + 1)} text="neutral"/>
      <Button onClick={() => setToBad(bad + 1)} text="bad"/>
      <StatisticsHeader/>
      <Statistics good={good} neutral={neutral} bad={bad}/>
    </div>
  )
}

export default App