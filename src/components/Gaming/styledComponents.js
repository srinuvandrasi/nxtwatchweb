import styled from 'styled-components'

export const GamingCon = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.lightMode ? '#0f0f0f' : '#f9f9f9')};
`
export const GamingBottom = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
`
export const GamingListCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
`
export const GamingTopCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  height: 10vh;
  background-color: ${props => (props.lightMode ? '#212121' : ' #cccccc')};
  width: 78vw;
  @media (max-width: 768px) {
    width: 100vw;
  }
`
export const GamingIconCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 50px;
  border-radius: 24px;
  width: 50px;
  background-color: #cbd5e1;
  margin-right: 20px;
  margin-left: 20px;
`
export const GamingHeading = styled.h1`
  font-size: 24px;
  color: ${props => (props.lightMode ? '#f9f9f9' : '#1e293b')};
`
export const OnNavBar = styled.div`
  display: flex;
  @media (max-width: 768px) {
    display: none;
  }
`
export const GamingVideosList = styled.ul`
  list-style-type: none;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  flex-wrap: wrap;
  align-items: flex-start;
  margin: 20px;
`

export const GamingVideosListItem = styled.li`
  margin: 16px;
`
export const GamingVideosHeading = styled.p`
  color: ${props => (props.lightMode ? '#f9f9f9' : '#1e293b')};
  font-size: 12px;
`
export const VideoImg = styled.img`
  width: 120px;
`
export const GamingVideosDes = styled.p`
  color: ${props => (props.lightMode ? '#cbd5e1' : '#0f0f0f')};
  font-size: 10px;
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
  color: #1e293b;
`
export const FailDes = styled.p`
  font-size: 12px;
  color: #1e293b;
`
export const NoResultBtn = styled.button`
  color: #f1f5f9;
  background-color: #3b82f6;
  border-width: 0px;
  height: 38px;
  width: 90px;
`
