import {Component} from 'react'
import Cookies from 'js-cookie'
import {IoIosSearch} from 'react-icons/io'

import Loader from 'react-loader-spinner'

import VideoItem from '../VideoItem'

import ContextConsumer from '../../context/ContextConsumer'

import {
  VideoListCon,
  VideoList,
  SearchBarCon,
  SearchInput,
  SearchBtn,
  LoadingCon,
  NoResultCon,
  NoResultImg,
  FailHeading,
  FailDes,
  NoResultBtn,
} from './styledComponents'

class VideosList extends Component {
  state = {
    videosList: [],
    apiStatus: '',
    searchVal: '',
  }

  componentDidMount() {
    this.getVideos()
  }

  updateSearch = event => {
    this.setState({searchVal: event.target.value})
  }

  getSearchedVideos = () => {
    this.setState({apiStatus: 'LOADING'}, this.getVideos)
  }

  retry = () => {
    this.setState({apiStatus: 'LOADING'}, this.getVideos)
  }

  getVideos = async () => {
    const {searchVal} = this.state
    this.setState({apiStatus: 'LOADING'})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchVal}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()

    if (response.ok) {
      const updatatedList = data.videos.map(eachVideo => ({
        id: eachVideo.id,
        title: eachVideo.title,
        thumbnailUrl: eachVideo.thumbnail_url,
        name: eachVideo.channel.name,
        profileImageUrl: eachVideo.channel.profile_image_url,
        viewCount: eachVideo.view_count,
        publishedAt: eachVideo.published_at,
      }))
      this.setState({videosList: updatatedList, apiStatus: 'SUCCESS'})
      console.log(response)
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
    const {videosList} = this.state
    return (
      <ContextConsumer.Consumer>
        {value => {
          const {lightMode} = value
          return (
            <>
              {videosList.length !== 0 ? (
                <VideoListCon>
                  <VideoList>
                    {videosList.map(eachVideo => (
                      <VideoItem videoItem={eachVideo} key={eachVideo.id} />
                    ))}
                  </VideoList>
                </VideoListCon>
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
    const {searchVal} = this.state
    return (
      <>
        <SearchBarCon>
          <SearchInput
            placeholder="Search"
            type="search"
            onChange={this.updateSearch}
            value={searchVal}
          />
          <SearchBtn
            type="button"
            data-testid="searchButton"
            onClick={this.getSearchedVideos}
          >
            <IoIosSearch font-size="20px" color="#ffffff" />
          </SearchBtn>
        </SearchBarCon>
        {this.renderAllView()}
      </>
    )
  }
}

export default VideosList
