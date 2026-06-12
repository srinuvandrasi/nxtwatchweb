import styled from 'styled-components'

export const VideoListCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: flex-start;
  flex-wrap: wrap;
  margin: 10px;
`
export const VideoList = styled.ul`
  list-style-type: none;
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: flex-start;
  flex-wrap: wrap;
`
export const SearchBarCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  margin-top: 20px;
  border: 1px solid #424242;
  width: 340px;
`
export const SearchInput = styled.input`
  width: 280px;
  height: 28px;
  border-width: 0px;
  padding: 10px;
  background-color: transparent;
  color: #606060;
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
export const LoadingCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  height: 50vh;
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
  border-radius: 8px;
  margin: 20px;
`
