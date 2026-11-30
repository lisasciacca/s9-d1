import { Component } from 'react'
import Button from './Button'

class Image extends Component {
  render() {
    return (
      <div className="card-img">
        <img
          src={this.props.src}
          alt={this.props.alt}
          className="framework"
        />
        <Button testo={this.props.testo} />
      </div>
    )
  }
}

export default Image