import styled from 'styled-components'

export const HeaderCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  background-color: ${props => (props.lightMode ? '#313131' : '#ffffff')};
  height: 12vh;
  width: 99vw;
`
export const LogoCon = styled.div`
  margin: 5px;
`
export const WebLogo = styled.img`
  width: 150px;
  margin-left: 10px;
`
export const ModeCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  margin: 10px;
  width: 300px;
`
export const ProfileLogo = styled.img`
  width: 30px;
  margin: 20px;
`
export const ProfileLogoCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  @media (max-width: 768px) {
    display: none;
  }
`

export const MenuCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  margin: 20px;
  @media (min-width: 768px) {
    display: none;
  }
`
export const MenuBtnCon = styled.button`
  background-color: transparent;
  border-width: 0px;
`
export const MenuBtnConWidth = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: flex-end;
  width: 200px;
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
  width: 180px;
  margin-top: 10px;
  background-color: ${props => (props.IsActive ? '#cccccc' : 'transparent')};
`
export const ItemName = styled.p`
  font-size: 16px;
  margin-left: 8px;
  color: ${props => (props.lightMode ? '#000000' : '')};
`
export const LogoutBtn = styled.button`
  background-color: transparent;
  border: 2px solid ${props => (props.lightMode ? '#ffffff' : '#313131')};
  color: ${props => (props.lightMode ? '#ffffff' : '#313131')};
  height: 28px;
  width: 86px;
  margin: 20px;
`
export const LogoutBtnCon = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  @media (max-width: 768px) {
    display: none;
  }
`
export const LogoutIconCon = styled.div`
    display: flex;
    flex-direction:column;
    align-items: center;
    justify-content: center;
    @media (min-width: 768px) {
    display: none;
`
export const LogoutBtnBig = styled.button`
  background-color: transparent;
  border-width: 0px;
  margin-right: 20px;
`
export const PopCon = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`

export const CloseBtn = styled.button`
  font-size: 16px;
  font-weight: 400;
  font-family: 'Roboto';
  color: ${props => (props.lightMode ? '#fffffff' : '#313131')};
  padding: 8px 15px 8px 15px;
  margin: 8px;
  margin-right: 10px;
  background-color: transparent;
  border: 1px solid ${props => (props.lightMode ? '#fffffff' : '#313131')};
  border-radius: 4px;
  outline: none;
`
export const ConfirmBtn = styled.button`
  font-size: 16px;
  font-weight: 400;
  font-family: 'Roboto';
  color: #ffffff;
  padding: 8px 15px 8px 15px;
  margin: 8px;
  margin-right: 20px;
  background-color: #3b82f6;
  border-radius: 4px;
  outline: none;
`
export const PopMsg = styled.p`
  color: ${props => (props.lightMode ? '#ffffff' : '#181818')};
  text-align: center;
  font-size: 16px;
`
export const BtnCon = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
`
export const MenuColseBtnCon = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  background-color: ${props => (props.lightMode ? '#313131' : '#ffffff')};
`
export const Menu = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  height: 100vh;
  width: 100vw;
  background-color: ${props => (props.lightMode ? '#313131' : '#ffffff')};
`
export const ModeBtn = styled.button`
  background-color: transparent;
  border-width: 0px;
`
export const PopLogout = styled.div`
  background-color: ${props => (props.lightMode ? '#313131' : '#ffffff')};
  background-size: cover;
`
