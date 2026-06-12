import {Component} from 'react'

import {Link} from 'react-router-dom'

import {formatDistanceToNow} from 'date-fns'
import {HiOutlineFire} from 'react-icons/hi'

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
  NoResultCon,
  NoResultImg,
  FailHeading,
  FailDes,
} from './styledComponents'

class SavedVideos extends Component {
  renderNoVideosView = () => (
    <ContextConsumer.Consumer>
      {value => {
        const {lightMode} = value
        return (
          <NoResultCon>
            <NoResultImg
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
              alt="no saved videos"
            />
            <FailHeading lightMode={lightMode}>
              No saved videos found
            </FailHeading>
            <FailDes lightMode={lightMode}>
              You can save your videos while watching them
            </FailDes>
          </NoResultCon>
        )
      }}
    </ContextConsumer.Consumer>
  )

  render() {
    return (
      <ContextConsumer.Consumer>
        {value => {
          const {lightMode, saveVideosList, changeTab} = value
          console.log(saveVideosList)
          return (
            <TrendingCon data-testid="savedVideos" lightMode={lightMode}>
              <Header />
              <TrendingBottom>
                <OnNavBar>
                  <SideNavbar />
                </OnNavBar>
                <TrendingListCon>
                  {saveVideosList.length !== 0 ? (
                    <TrendingTopCon lightMode={lightMode}>
                      <TrendingIconCon>
                        <HiOutlineFire color="#ff0000" fontSize="28px" />
                      </TrendingIconCon>
                      <TrendingHeading lightMode={lightMode}>
                        Saved Videos
                      </TrendingHeading>
                    </TrendingTopCon>
                  ) : (
                    <></>
                  )}

                  {saveVideosList.length !== 0 ? (
                    <TrendingVideosList>
                      {saveVideosList.map(eachVideo => {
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
                                <TrendingVideosItemHeading
                                  lightMode={lightMode}
                                >
                                  {eachVideo.title}
                                </TrendingVideosItemHeading>
                                <TrendingVideosItemChannel
                                  lightMode={lightMode}
                                >
                                  {eachVideo.name}
                                </TrendingVideosItemChannel>
                                <ViewsAndYearsCon>
                                  <ViewsAndYears lightMode={lightMode}>
                                    {eachVideo.viewCount}
                                  </ViewsAndYears>
                                  <ViewsAndYears lightMode={lightMode}>
                                    {date.slice(date.length - 7, date.length)}{' '}
                                    ago
                                  </ViewsAndYears>
                                </ViewsAndYearsCon>
                              </TrendingVideosItemDetails>
                            </TrendingVideosItem>
                          </Link>
                        )
                      })}
                    </TrendingVideosList>
                  ) : (
                    this.renderNoVideosView()
                  )}
                </TrendingListCon>
              </TrendingBottom>
            </TrendingCon>
          )
        }}
      </ContextConsumer.Consumer>
    )
  }
}

export default SavedVideos
