// Write your code here
import './index.css'

const RepositoryItem = props => {
  const {each} = props
  const {name, issuesCount, forksCount, starsCount, avatarUrl} = each
  return (
    <li className="li">
      <img src={avatarUrl} alt={name} className="avatarImg" />
      <h1 className="h1">{name}</h1>
      <div className="img">
        <img
          src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
          alt="stars"
          className="stars"
        />
        <p>{starsCount} stars</p>
      </div>
      <div className="img">
        <img
          src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
          alt="forks"
          className="stars"
        />
        <p>{forksCount} forks </p>
      </div>
      <div className="img">
        <img
          src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
          alt="open issues"
          className="stars"
        />
        <p>{issuesCount} open issues </p>
      </div>
    </li>
  )
}

export default RepositoryItem
