import styled from 'styled-components'

export const LoginCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${props => (props.lightMode ? '#313131' : '#ffffff')};
  height: 100vh;
`
export const LoginCard = styled.form`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${props => (props.lightMode ? '#0f0f0f' : '#ffffff')};
  box-shadow: ${props => (props.lightMode ? '' : '0px 0px 15px 2px #7e858e')};
  border-radius: 12px;
  margin: 20px;
  width: 500px;
  height: 640px;
`
export const LogoImg = styled.img`
  width: 200px;
  margin: 30px;
`
export const InputCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
`
export const Input = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 10px;
`
export const InputLabel = styled.label`
  color: #909090;
  font-size: 12px;
  margin: 5px;
`
export const InputEle = styled.input`
  width: 260px;
  font-size: 12px;
  height: 36px;
  padding: 10px;
  border-radius: 4px;
  border-width: 1px;
  border-color: #909090;
  margin-top: 10px;
  margin-bottom: 10px;
  color: ${props => (props.lightMode ? '#ffffff' : '#313131')};
  background-color: transparent;
`
export const ShowPasswordCon = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
  margin: 10px;
  margin-left: 25px;
  width: 300px;
`
export const CheckBoxInput = styled.input`
  width: 12px;
`
export const CheckBoxLabel = styled.label`
  font-size: 12px;
  color: #313131;
  margin-left: 8px;
`
export const LoginBtnCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
`

export const LoginBtn = styled.button`
    background-color: #3b82f6;
    width:280px;
    margin:10px
    height: 40px;
    border-width:0px;
    color: #ffffff;
    padding: 10px;
    border-radius: 12px;
`
export const ErrorMsg = styled.p`
  color: #ff0000;
  font-size: 10px;
  text-align: left;
`
