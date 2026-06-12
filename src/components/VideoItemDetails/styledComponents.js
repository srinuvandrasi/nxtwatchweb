import styled from 'styled-components'

export const VideoDetailsCon = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.lightMode ? '#181818' : '#f9f9f9')};
`
export const VideoItemBottom = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
`
export const OnNavBar = styled.div`
  display: flex;
  @media (max-width: 768px) {
    display: none;
  }
`
export const ReactPlayerCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin: 20px;
`
export const VideoItemDetailsCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  margin: 20px;
`
export const VideoItemDetailsHeading = styled.p`
  font-size: 20px;
  color: ${props => (props.lightMode ? '#f9f9f9' : '#181818')};
`
export const VideoDetailsCountAndLikesCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 70vw;
`
export const VideoCountAndTimeCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
`
export const ViewAndPublishedDate = styled.p`
  font-size: 16px;
  margin-left: 10px;
  color: ${props => (props.lightMode ? '#f9f9f9' : '#181818')};
`
export const LikeAndSavedCon = styled.button`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-left: 10px;
  background-color: transparent;
  border-width: 0px;
  color: #3b82f6;
`
export const LikeAndSavedText = styled.p`
  font-size: 12px;
  margin-left: 5px;
  color: ${props => (props.lightMode ? '#2563eb' : '#64748b')};
  font-weight: ${props => (props.lightMode ? 'bold' : '')};
`
export const ChannelDetailsCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-left: 10px;
`
export const ChannelLogoCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin: 10px;
`
export const ChannelLogo = styled.img`
  width: 50px;
  border-radius: 24px;
`
export const VideoDetailsDesCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  margin: 10px;
`
export const VideoDetailsDes = styled.p`
  font-size: 12px;
  margin-left: 40px;
  color: ${props => (props.lightMode ? '#f9f9f9' : '#181818')};
`
export const LoadingCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 70vw;
`
export const NoResultCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 60vh;
  width: 70vw;
`
export const NoResultImg = styled.img`
  width: 300px;
  margin-top: 40px;
`
export const FailHeading = styled.h1`
  font-size: 28px;
  color: ${props => (props.lightMode ? '#cbd5e1' : '#0f0f0f')};
`
export const FailDes = styled.p`
  font-size: 12px;
  color: ${props => (props.lightMode ? '#cbd5e1' : '#0f0f0f')};
`
export const NoResultBtn = styled.button`
  color: #f1f5f9;
  background-color: #3b82f6;
  border-width: 0px;
  height: 38px;
  width: 90px;
`
