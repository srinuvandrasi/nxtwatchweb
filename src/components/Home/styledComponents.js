import styled from 'styled-components'

export const HomeCon = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.lightMode ? '#181818' : '#f9f9f9')};
`
export const HomeBottom = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
`
export const HomeResultCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  margin-left: 30px;
`
export const BannerCon = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  height: 30vh;
  background-size: cover;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  width: 75vw;
`
export const BannerLogoCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 70vw;
`
export const BannerLogo = styled.img`
  width: 150px;
  margin: 10px;
`
export const BannerCloseBtn = styled.button`
  background-color: transparent;
  border-width: 0px;
`
export const BannerDes = styled.p`
  color: #181818;
  font-size: 24px;
  margin: 10px;
`
export const BannerBtn = styled.button`
  background-color: transparent;
  border: 2px solid #181818;
  color: #181818;
  margin: 10px;
`
export const SearchBarCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  margin-top: 20px;
  border: 1px solid #424242;
`
export const SearchInput = styled.input`
  width: 280px;
  height: 28px;
  border-width: 0px;
  padding: 10px;
  background-color: transparent;
  font-size: 16px;
`
export const SearchBtn = styled.button`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 1px solid #424242;
  background-color: #424242;
  height: 28px;
  width: 60px;
`
export const OnNavBar = styled.div`
  display: flex;
  @media (max-width: 768px) {
    display: none;
  }
`
