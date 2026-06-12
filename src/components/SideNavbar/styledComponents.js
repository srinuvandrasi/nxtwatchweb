import styled from 'styled-components'

export const NavCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  width: 300px;
  height: 100vh;
  background-color: ${props => (props.lightMode ? '#313131' : '#ffffff')};
`
export const ListCon = styled.ul`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  list-style-type: none;
  width: 300px;
`
export const ListItem = styled.li`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  border-radius: 4px;
  width: 250px;
  margin-top: 10px;
  background-color: ${props => (props.IsActive ? '#cccccc' : 'transparent')};
`
export const ItemName = styled.p`
  font-size: 16px;
  margin-left: 8px;
  color: ${props => (props.lightMode ? '#000000' : '')};
`
export const ContactCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
`
export const ContactHeading = styled.p`
  font-size: 24px;
  color: ${props => (props.lightMode ? '#f9f9f9' : '#1e293b')};
  margin: 10px;
`
export const LogosCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: flex-start;
`
export const ContactIcon = styled.img`
  width: 30px;
  margin: 12px;
`
export const ContactDes = styled.p`
  font-size: 12px;
  color: #212121;
  margin: 10px;
  color: ${props => (props.lightMode ? '#f9f9f9' : '#1e293b')};
`
