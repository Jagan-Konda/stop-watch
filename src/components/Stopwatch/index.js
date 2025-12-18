import './index.css'
import {Component} from 'react'

class Stopwatch extends Component {
  state = {isStopwatchRunning: false, timeElapsedInSeconds: 0}

  tick = () => {
    this.setState(prevState => ({
      timeElapsedInSeconds: prevState.timeElapsedInSeconds + 1,
    }))
  }

  onStart = () => {
    this.setState({isStopwatchRunning: true})
    this.timerId = setInterval(this.tick, 1000)
  }

  onStop = () => {
    this.setState({isStopwatchRunning: false})
    clearInterval(this.timerId)
  }

  onReset = () => {
    this.setState({timeElapsedInSeconds: 0, isStopwatchRunning: false})
  }

  getTimeInStringFormat = () => {
    const {timeElapsedInSeconds} = this.state
    const seconds = timeElapsedInSeconds % 60
    const minutes = Math.floor(timeElapsedInSeconds / 60)

    const stringifiedSeconds = seconds > 9 ? seconds : `0${seconds}`
    const stringifiedMinutes = minutes > 9 ? minutes : `0${minutes}`

    return `${stringifiedMinutes}:${stringifiedSeconds}`
  }

  render() {
    const stringifiedTime = this.getTimeInStringFormat()
    return (
      <div className="bg-container">
        <div className="responsive-container">
          <h1 className="heading">Stopwatch</h1>
          <div className="card">
            <div className="timer-with-img-container">
              <img
                className="image"
                src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
                alt="stopwatch"
              />
              <p className="timer-text">Timer</p>
            </div>
            <h1 className="heading">{stringifiedTime}</h1>
            <div className="buttons-container">
              <button
                onClick={this.onStart}
                className="button start"
                type="button"
              >
                Start
              </button>
              <button
                onClick={this.onStop}
                className="button stop"
                type="button"
              >
                Stop
              </button>
              <button
                onClick={this.onReset}
                className="button reset"
                type="button"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
export default Stopwatch
