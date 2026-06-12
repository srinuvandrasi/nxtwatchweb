import {Component} from 'react'
import ReactPlayer from 'react-player'

import Cookies from 'js-cookie'
import {formatDistanceToNow} from 'date-fns'
import Loader from 'react-loader-spinner'

import {BiDislike, BiLike} from 'react-icons/bi'
import {MdPlaylistAdd} from 'react-icons/md'

import Header from '../Header'

import SideNavbar from '../SideNavbar'

import ContextConsumer from '../../context/ContextConsumer'
import {
  VideoDetailsCon,
  VideoItemBottom,
  OnNavBar,
  ReactPlayerCon,
  VideoItemDetailsCon,
  VideoItemDetailsHeading,
  VideoDetailsCountAndLikesCon,
  VideoCountAndTimeCon,
  ViewAndPublishedDate,
  LikeAndSavedCon,
  LikeAndSavedText,
  ChannelDetailsCon,
  ChannelLogoCon,
  ChannelLogo,
  VideoDetailsDesCon,
  VideoDetailsDes,
  LoadingCon,
  NoResultCon,
  NoResultImg,
  FailHeading,
  FailDes,
  NoResultBtn,
} from './styledComponents'

class VideoItemDetails extends Component {
  state = {
    apiStatus: '',
    videoDetails: {},
    like: false,
    disLike: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  onLike = () => {
    this.setState(prevSt => ({like: !prevSt.like, disLike: false}))
  }

  onDislike = () => {
    this.setState(prevSt => ({like: false, disLike: !prevSt.disLike}))
  }

  getVideoDetails = async () => {
    this.setState({apiStatus: 'LOADING'})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const apiUrl = `https://apis.ccbp.in/videos/${id}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    const updatatedData = {
      id: data.video_details.id,
      title: data.video_details.title,
      videoUrl: data.video_details.video_url,
      thumbnailUrl: data.video_details.thumbnail_url,
      name: data.video_details.channel.name,
      profileImageUrl: data.video_details.channel.profile_image_url,
      subscriberCount: data.video_details.channel.subscriber_count,
      viewCount: data.video_details.view_count,
      publishedAt: data.video_details.published_at,
      description: data.video_details.description,
    }
    console.log(updatatedData)

    if (response.ok) {
      this.setState({videoDetails: updatatedData, apiStatus: 'SUCCESS'})
    } else {
      this.setState({apiStatus: 'FAILURE'})
    }
  }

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

  renderSuccessView = () => {
    const {videoDetails, disLike, like} = this.state
    const date = formatDistanceToNow(new Date(videoDetails.publishedAt))

    return (
      <ContextConsumer.Consumer>
        {value => {
          const {lightMode, saveVideosList, saveVideo} = value
          const isInList = saveVideosList.some(
            eachVideo => eachVideo.id === videoDetails.id,
          )
          return (
            <div>
              <ReactPlayerCon>
                <ReactPlayer width="100%" url={videoDetails.videoUrl} />
              </ReactPlayerCon>
              <VideoItemDetailsCon>
                <VideoItemDetailsHeading lightMode={lightMode}>
                  {videoDetails.title}
                </VideoItemDetailsHeading>
                <VideoDetailsCountAndLikesCon>
                  <VideoCountAndTimeCon>
                    <ViewAndPublishedDate lightMode={lightMode}>
                      {videoDetails.viewCount} views
                    </ViewAndPublishedDate>

                    <ViewAndPublishedDate lightMode={lightMode}>
                      {date.slice(date.length - 7, date.length)} ago
                    </ViewAndPublishedDate>
                  </VideoCountAndTimeCon>
                  <VideoCountAndTimeCon>
                    <LikeAndSavedCon onClick={this.onLike}>
                      <BiLike
                        color={like ? '#2563eb' : '#64748b'}
                        fontSize="20px"
                      />
                      <LikeAndSavedText color="#64748b" lightMode={like}>
                        like
                      </LikeAndSavedText>
                    </LikeAndSavedCon>
                    <LikeAndSavedCon onClick={this.onDislike}>
                      <BiDislike
                        fontSize="20px"
                        color={disLike ? '#2563eb' : '#64748b'}
                      />
                      <LikeAndSavedText color="#64748b" lightMode={disLike}>
                        Dislike
                      </LikeAndSavedText>
                    </LikeAndSavedCon>
                    <LikeAndSavedCon onClick={() => saveVideo(videoDetails)}>
                      <MdPlaylistAdd
                        fontSize="20px"
                        color={isInList ? '#2563eb' : '#64748b'}
                      />
                      <LikeAndSavedText color="#64748b" lightMode={isInList}>
                        {isInList ? 'Saved' : 'Save'}
                      </LikeAndSavedText>
                    </LikeAndSavedCon>
                  </VideoCountAndTimeCon>
                </VideoDetailsCountAndLikesCon>
                <hr width="100%" />
                <ChannelDetailsCon>
                  <ChannelLogoCon>
                    <ChannelLogo
                      src={videoDetails.profileImageUrl}
                      alt="channel logo"
                    />
                  </ChannelLogoCon>
                  <div>
                    <LikeAndSavedText lightMode={lightMode}>
                      {videoDetails.name}
                    </LikeAndSavedText>
                    <LikeAndSavedText lightMode={lightMode}>
                      {videoDetails.subscriberCount} subscribers
                    </LikeAndSavedText>
                  </div>
                </ChannelDetailsCon>
                <VideoDetailsDesCon>
                  <VideoDetailsDes lightMode={lightMode}>
                    {videoDetails.description}
                  </VideoDetailsDes>
                </VideoDetailsDesCon>
              </VideoItemDetailsCon>
            </div>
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
    const {videoDetails} = this.state
    const {publishedAt} = videoDetails
    console.log(publishedAt)
    return (
      <ContextConsumer.Consumer>
        {value => {
          const {lightMode} = value

          return (
            <VideoDetailsCon
              data-testid="videoItemDetails"
              lightMode={lightMode}
            >
              <Header />
              <VideoItemBottom>
                <OnNavBar>
                  <SideNavbar />
                </OnNavBar>
                {this.renderAllView()}
              </VideoItemBottom>
            </VideoDetailsCon>
          )
        }}
      </ContextConsumer.Consumer>
    )
  }
}

export default VideoItemDetails
