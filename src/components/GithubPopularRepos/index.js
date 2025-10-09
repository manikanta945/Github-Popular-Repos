import {Component} from 'react'
import Loader from 'react-loader-spinner'
import RepositoryItem from '../RepositoryItem'
import LanguageFilterItem from '../LanguageFilterItem'

import './index.css'

const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

// Write your code here

class GithubPopularRepos extends Component {
  state = {
    activeTab: languageFiltersData[0].id,
    apiStatus: apiStatusConstants.initial,
    listOfRepos: [],
  }

  componentDidMount() {
    this.getFetchData()
  }

  getFetchData = async () => {
    const {activeTab} = this.state
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const urlApi = `https://apis.ccbp.in/popular-repos?language=${activeTab}`

    const request = await fetch(urlApi)
    if (request.ok) {
      const data = await request.json()
      const newData = data.popular_repos.map(each => ({
        name: each.name,
        id: each.id,
        issuesCount: each.issues_count,
        forksCount: each.forks_count,
        starsCount: each.stars_count,
        avatarUrl: each.avatar_url,
      }))
      this.setState({
        listOfRepos: newData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  clickEvent = activeTabId => {
    this.setState({activeTab: activeTabId}, this.getFetchData)
  }

  render() {
    const {listOfRepos, apiStatus, activeTab} = this.state
    const functOfswitchCase = () => {
      switch (apiStatus) {
        case apiStatusConstants.inProgress:
          return (
            <div data-testid="loader">
              <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
            </div>
          )
        case apiStatusConstants.failure:
          return <h1>failure</h1>
        case apiStatusConstants.success:
          return (
            <ul className="listOfRepos">
              {listOfRepos.map(each => (
                <RepositoryItem each={each} key={each.id} />
              ))}
            </ul>
          )
        case apiStatusConstants.initial:
          return <h1>initial</h1>
        default:
          return null
      }
    }
    return (
      <div className="main">
        <h1>Popular</h1>
        <ul className="languageFiltersData">
          {languageFiltersData.map(each => (
            <LanguageFilterItem
              each={each}
              key={each.id}
              isActive={activeTab === each.id}
              clickEvent={this.clickEvent}
            />
          ))}
        </ul>
        {functOfswitchCase()}
      </div>
    )
  }
}

export default GithubPopularRepos
