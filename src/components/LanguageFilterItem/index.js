// Write your code here
import './index.css'

const LanguageFilterItem = props => {
  const {each, clickEvent, isActive} = props
  const {id, language} = each
  const languageFilterBtn = () => {
    clickEvent(id)
  }

  const tabClassName = isActive ? 'button-active' : 'btn'

  return (
    <li className="list">
      <button
        type="button"
        className={tabClassName}
        onClick={languageFilterBtn}
      >
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
