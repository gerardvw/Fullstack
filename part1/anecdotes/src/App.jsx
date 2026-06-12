import { useState } from 'react'

const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button>

const AnecdoteTitle = () => <h1>Anecdote of the day</h1>
const AnecdoteTitleMostVotes = () => <h1>Anecdote with most votes</h1>
const AnecdoteWithVotes = ({text, votes}) => <div>{text}<br/>has {votes} votes</div>

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [selected, setSelected] = useState(0)
  const [votes, setVote] = useState(new Uint32Array(anecdotes.length))
  const [indexMax, setMax] = useState(0)

  const randomize = () => {
    const randomNumber = randomNumberInRange(0, 7)
    console.log('randomNumber', randomNumber)
    setSelected(randomNumber)
  }

  const vote = () => {
    console.log('votes before', votes)
    const copy = [ ...votes ]
    copy[selected] += 1
    setVote(copy)
    setMax(indexOfMax(copy))
  }

  function indexOfMax(arr) {
    if (arr.length === 0) {
        return -1;
    }

    var max = arr[0];
    var maxIndex = 0;

    for (var i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            maxIndex = i;
            max = arr[i];
        }
    }
    console.log('maxIndex', maxIndex)

    return maxIndex;
  }

  function randomNumberInRange(min, max) {
    if (typeof min !== "number" || typeof max !== "number" || min > max) {
      console.error("Invalid range values");
      return null;
    }
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  
  return (
    <>
      <AnecdoteTitle/>
      <AnecdoteWithVotes text={anecdotes[selected]} votes={votes[selected]}/>
      <Button onClick={() => vote()} text="vote"/>
      <Button onClick={() => randomize()} text="next anecdote"/>
      <AnecdoteTitleMostVotes/>
      <AnecdoteWithVotes text={anecdotes[indexMax]} votes={votes[indexMax]}/>
    </>
  )
}

export default App