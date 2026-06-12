import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {HiOutlineFire} from 'react-icons/hi'
import {formatDistanceToNow} from 'date-fns'

import Loader from 'react-loader-spinner'

import Header from '../Header'

import SideNavbar from '../SideNavbar'

import ContextConsumer from '../../context/ContextConsumer'

import {
  TrendingCon,
  TrendingBottom,
  TrendingListCon,
  OnNavBar,
  TrendingTopCon,
  TrendingIconCon,
  TrendingHeading,
  TrendingVideosList,
  TrendingVideosItem,
  TrendingVideosItemImgCon,
  TrendingVideosItemImg,
  TrendingVideosItemDetails,
  TrendingVideosItemHeading,
  TrendingVideosItemChannel,
  ViewsAndYearsCon,
  ViewsAndYears,
  LoadingCon,
  NoResultCon,
  NoResultImg,
  FailHeading,
  FailDes,
  NoResultBtn,
} from './styledComponents'

class Trending extends Component {
  state = {
    trendingVideosList: [],
    apiStatus: '',
  }

  componentDidMount() {
    this.getTrendingVideos()
  }

  retry = () => {
    this.setState({apiStatus: 'LOADING'}, this.getTrendingVideos)
  }

  getTrendingVideos = async () => {
    this.setState({apiStatus: 'LOADING'})
    const apiUrl = 'https://apis.ccbp.in/videos/trending'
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
        name: eachVideo.channel.name,
        profileImageUrl: eachVideo.channel.profile_image_url,
        viewCount: eachVideo.view_count,
        publishedAt: eachVideo.published_at,
      }))
      this.setState({trendingVideosList: updatedData, apiStatus: 'SUCCESS'})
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
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
              }
              alt="failure view"
            />
            <FailHeading lightMode={lightMode}>
              Oops! Something Went Wrong
            </FailHeading>
            <FailDes lightMode={lightMode}>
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
    const {trendingVideosList} = this.state
    return (
      <ContextConsumer.Consumer>
        {value => {
          const {lightMode, changeTab} = value
          return (
            <>
              {trendingVideosList.length !== 0 ? (
                <TrendingVideosList>
                  {trendingVideosList.map(eachVideo => {
                    const date = formatDistanceToNow(
                      new Date(eachVideo.publishedAt),
                    )
                    return (
                      <Link to={`/videos/${eachVideo.id}`}>
                        <TrendingVideosItem
                          key={eachVideo.id}
                          onClick={changeTab}
                        >
                          <TrendingVideosItemImgCon>
                            <TrendingVideosItemImg
                              src={eachVideo.thumbnailUrl}
                              alt="video thumbnail"
                            />
                          </TrendingVideosItemImgCon>
                          <TrendingVideosItemDetails>
                            <TrendingVideosItemHeading lightMode={lightMode}>
                              {eachVideo.title}
                            </TrendingVideosItemHeading>
                            <TrendingVideosItemChannel lightMode={lightMode}>
                              {eachVideo.name}
                            </TrendingVideosItemChannel>
                            <ViewsAndYearsCon>
                              <ViewsAndYears lightMode={lightMode}>
                                {eachVideo.viewCount}
                              </ViewsAndYears>
                              <ViewsAndYears lightMode={lightMode}>
                                {date.slice(date.length - 7, date.length)} ago
                              </ViewsAndYears>
                            </ViewsAndYearsCon>
                          </TrendingVideosItemDetails>
                        </TrendingVideosItem>
                      </Link>
                    )
                  })}
                </TrendingVideosList>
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
    return (
      <ContextConsumer.Consumer>
        {value => {
          const {lightMode} = value
          return (
            <TrendingCon data-testid="trending" lightMode={lightMode}>
              <Header />
              <TrendingBottom>
                <OnNavBar>
                  <SideNavbar />
                </OnNavBar>

                <TrendingListCon>
                  <TrendingTopCon lightMode={lightMode}>
                    <TrendingIconCon>
                      <HiOutlineFire color="#ff0000" fontSize="28px" />
                    </TrendingIconCon>
                    <TrendingHeading lightMode={lightMode}>
                      Trending
                    </TrendingHeading>
                  </TrendingTopCon>
                  {this.renderAllView()}
                </TrendingListCon>
              </TrendingBottom>
            </TrendingCon>
          )
        }}
      </ContextConsumer.Consumer>
    )
  }
}
export default Trending
