import styled from 'styled-components'

export const NotFoundCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 70vw;
  background-color: ${props => (props.lightMode ? '#181818' : '#f9f9f9')};
`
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
export const OnNavBar = styled.div`
  display: flex;
  @media (max-width: 768px) {
    display: none;
  }
`
export const NotFoundImg = styled.img`
  width: 280px;
  margin-top: 20vh;
`
export const NotFoundHeading = styled.h1`
  font-size: 32px;
  color: ${props => (props.lightMode ? '#cbd5e1' : '#0f0f0f')};
`
export const NotFoundDes = styled.p`
  font-size: 16px;
  color: ${props => (props.lightMode ? '#cbd5e1' : '#0f0f0f')};
`
