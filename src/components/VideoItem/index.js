import {Link} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'

import ContextConsumer from '../../context/ContextConsumer'

import {
  EachVideoItem,
  ThumbNail,
  VideoCardDetails,
  ChannelLogoCon,
  ChannelLogo,
  DetailsCon,
  VideoTitle,
  ChannelName,
  ViewsAndTime,
  Views,
} from './styledComponents'

const VideoItem = props => {
  const {videoItem} = props
  const {
    id,
    title,
    thumbnailUrl,
    name,
    profileImageUrl,
    viewCount,
    publishedAt,
  } = videoItem
  const date = formatDistanceToNow(new Date(publishedAt))

  return (
    <ContextConsumer.Consumer>
      {value => {
        const {changeTab} = value
        return (
          <Link to={`/videos/${id}`}>
            <EachVideoItem onClick={changeTab}>
              <ThumbNail src={thumbnailUrl} alt="video thumbnail" />
              <VideoCardDetails>
                <ChannelLogoCon>
                  <ChannelLogo src={profileImageUrl} alt="channel logo" />
                </ChannelLogoCon>
                <DetailsCon>
                  <VideoTitle>{title}</VideoTitle>
                  <ChannelName>{name}</ChannelName>
                  <ViewsAndTime>
                    <Views>{viewCount}</Views>
                    <Views>
                      {date.slice(date.length - 7, date.length)} ago
                    </Views>
                  </ViewsAndTime>
                </DetailsCon>
              </VideoCardDetails>
            </EachVideoItem>
          </Link>
        )
      }}
    </ContextConsumer.Consumer>
  )
}

export default VideoItem
