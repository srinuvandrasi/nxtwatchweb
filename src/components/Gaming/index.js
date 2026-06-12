import {Component} from 'react'
import {Link} from 'react-router-dom'

import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {IoGameController} from 'react-icons/io5'

import Header from '../Header'

import SideNavbar from '../SideNavbar'

import ContextConsumer from '../../context/ContextConsumer'

import {
  GamingCon,
  GamingBottom,
  GamingListCon,
  OnNavBar,
  GamingTopCon,
  GamingIconCon,
  GamingHeading,
  GamingVideosList,
  GamingVideosListItem,
  GamingVideosHeading,
  VideoImg,
  GamingVideosDes,
  LoadingCon,
  NoResultCon,
  NoResultImg,
  FailHeading,
  FailDes,
  NoResultBtn,
} from './styledComponents'

class Gaming extends Component {
  state = {
    gamingVideosList: [],
    apiStatus: '',
  }

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({apiStatus: 'LOADING'})
    const apiUrl = 'https://apis.ccbp.in/videos/gaming'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()

    if (response.ok) {
      const updatedData = data.videos.map(eachVideo => ({
        id: eachVideo.id,
        title: eachVideo.title,
        thumbnailUrl: eachVideo.thumbnail_url,
        viewCount: eachVideo.view_count,
      }))
      this.setState({gamingVideosList: updatedData, apiStatus: 'SUCCESS'})
      console.log(updatedData)
    } else {
      this.setState({apiStatus: 'FAILURE'})
    }
  }

  renderFailureView = () => (
    <ContextConsumer.Consumer>
      {value => {
        const {lightMode} = value
        return (
          <NoResultCon>
            <NoResultImg
              src={
                lightMode
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
              }
              alt="failure view"
            />
            <FailHeading>Oops! Something Went Wrong</FailHeading>
            <FailDes>
              We are having some trouble to complete your request. Please try
              again.
            </FailDes>
            <NoResultBtn type="button" onClick={this.retry}>
              Retry
            </NoResultBtn>
          </NoResultCon>
        )
      }}
    </ContextConsumer.Consumer>
  )

  renderLoadingView = () => (
    <ContextConsumer.Consumer>
      {value => {
        const {lightMode} = value
        return (
          <LoadingCon data-testid="loader">
            <Loader
              type="ThreeDots"
              color={lightMode ? '#ffffff' : '#000000'}
              height="50"
              width="50"
            />
          </LoadingCon>
        )
      }}
    </ContextConsumer.Consumer>
  )

  renderSuccessView = () => {
    const {gamingVideosList} = this.state
    return (
      <ContextConsumer.Consumer>
        {value => {
          const {lightMode, changeTab} = value
          return (
            <>
              {gamingVideosList.length !== 0 ? (
                <GamingVideosList>
                  {gamingVideosList.map(eachVideo => (
                    <Link to={`/videos/${eachVideo.id}`}>
                      <GamingVideosListItem
                        key={eachVideo.id}
                        onClick={changeTab}
                      >
                        <VideoImg
                          src={eachVideo.thumbnailUrl}
                          alt="video thumbnail"
                        />
                        <GamingVideosHeading lightMode={lightMode}>
                          {eachVideo.title}
                        </GamingVideosHeading>
                        <GamingVideosDes lightMode={lightMode}>
                          {eachVideo.viewCount} Watching Worldwide
                        </GamingVideosDes>
                      </GamingVideosListItem>
                    </Link>
                  ))}
                </GamingVideosList>
              ) : (
                <NoResultCon>
                  <NoResultImg
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                    alt="no videos"
                  />
                  <FailHeading lightMode={lightMode}>
                    No Search results found
                  </FailHeading>
                  <FailDes lightMode={lightMode}>
                    Try different key words or remove search filter
                  </FailDes>
                  <NoResultBtn type="button" onClick={this.retry}>
                    Retry
                  </NoResultBtn>
                </NoResultCon>
              )}
            </>
          )
        }}
      </ContextConsumer.Consumer>
    )
  }

  renderAllView = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case 'SUCCESS':
        return this.renderSuccessView()
      case 'FAILURE':
        return this.renderFailureView()
      case 'LOADING':
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    const {gamingVideosList} = this.state
    console.log(gamingVideosList)
    return (
      <ContextConsumer.Consumer>
        {value => {
          const {lightMode} = value
          return (
            <GamingCon data-testid="gaming" lightMode={lightMode}>
              <Header />
              <GamingBottom>
                <OnNavBar>
                  <SideNavbar />
                </OnNavBar>
                <GamingListCon>
                  <GamingTopCon lightMode={lightMode}>
                    <GamingIconCon>
                      <IoGameController color="#ff0000" fontSize="24px" />
                    </GamingIconCon>
                    <GamingHeading lightMode={lightMode}>Gaming</GamingHeading>
                  </GamingTopCon>
                  {this.renderAllView()}
                </GamingListCon>
              </GamingBottom>
            </GamingCon>
          )
        }}
      </ContextConsumer.Consumer>
    )
  }
}

export default Gaming
