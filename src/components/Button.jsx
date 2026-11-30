import './Button.css'

function Button(props) {
  return (
    <button type="button" className="button">
      {props.testo}
    </button>
  )
}

export default Button 