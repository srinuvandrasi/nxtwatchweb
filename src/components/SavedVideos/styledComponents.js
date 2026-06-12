import styled from 'styled-components'

export const TrendingCon = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.lightMode ? '#181818' : '#f9f9f9')};
`
export const TrendingBottom = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
`
export const TrendingListCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
`
export const TrendingTopCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  background-color: ${props => (props.lightMode ? '#212121' : ' #cccccc')};
  width: 72vw;
  height: 12vh;
`
export const TrendingIconCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 50px;
  border-radius: 28px;
  width: 50px;
  background-color: #cbd5e1;
  margin-right: 20px;
  margin-left: 20px;
`
export const TrendingHeading = styled.h1`
  font-size: 28px;
  color: ${props => (props.lightMode ? '#f9f9f9' : '#1e293b')};
`
export const TrendingVideosList = styled.ul`
  list-style-type: none;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
`
export const TrendingVideosItem = styled.li`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  height: 260px;
`
export const TrendingVideosItemImgCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 20px;
`
export const TrendingVideosItemImg = styled.img`
  width: 300px;
  height: 180px;
  backgroung-size: cover;
`
export const TrendingVideosItemDetails = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
`
export const TrendingVideosItemHeading = styled.p`
  font-size: 16px;
  color: ${props => (props.lightMode ? '#f9f9f9' : '#1e293b')};
`
export const TrendingVideosItemChannel = styled.p`
  font-size: 12px;
  color: ${props => (props.lightMode ? '#cbd5e1' : '#0f0f0f')};
`

export const OnNavBar = styled.div`
  display: flex;
  @media (max-width: 768px) {
    display: none;
  }
`
export const ViewsAndYearsCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
`
export const ViewsAndYears = styled.p`
  font-size: 10px;
  margin-right: 10px;
  color: ${props => (props.lightMode ? '#cbd5e1' : '#0f0f0f')};
`
export const LoadingCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  height: 20vh;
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
