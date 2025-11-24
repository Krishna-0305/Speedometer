import {Component} from 'react'

import './index.css'

class Speedometer extends Component {
  state = {speed: 0}

  accelerate = () => {
    const {speed} = this.state
    console.log(speed)
    this.setState(prevState => ({speed: Math.min(prevState.speed + 10, 200)}))
  }

  break = () => {
    this.setState(prevState => ({speed: Math.max(prevState.speed - 10, 0)}))
  }

  render() {
    const {speed} = this.state
    return (
      <div className="container">
        <h1>Speedometer</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
          alt="Speedometer"
        />
        <h3>Speed is {speed}mph</h3>
        <p>Min Limit is 0mph, Max Limit is 200mph</p>
        <div>
          <button type="button" onClick={this.accelerate}>
            Accelerate
          </button>
          <button type="button" onClick={this.break}>
            Apply Brake
          </button>
        </div>
      </div>
    )
  }
}

export default Speedometer
