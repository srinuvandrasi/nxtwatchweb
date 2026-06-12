import {Component} from 'react'

import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import ContextConsumer from '../../context/ContextConsumer'

import {
  LoginCon,
  LoginCard,
  LogoImg,
  InputCon,
  Input,
  InputLabel,
  InputEle,
  ShowPasswordCon,
  CheckBoxInput,
  CheckBoxLabel,
  LoginBtnCon,
  LoginBtn,
  ErrorMsg,
} from './styledComponents'

class LoginRoute extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    errorMSgShow: false,
    errorMsg: '',
  }

  updateUsername = event => {
    this.setState({username: event.target.value})
  }

  updatePassword = event => {
    this.setState({password: event.target.value})
  }

  showPassword = () => {
    this.setState(prevSt => ({showPassword: !prevSt.showPassword}))
  }

  submitSuccess = jwtToken => {
    const {history} = this.props
    const home = 'HOME'
    Cookies.set('jwt_token', jwtToken, {expires: 30, path: '/'})
    Cookies.set('active_tab', home)
    history.replace('/')
  }

  submitFailure = errorMsg => {
    this.setState({errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok) {
      this.submitSuccess(data.jwt_token)
    } else {
      this.submitFailure(data.error_msg)
      this.setState({errorMSgShow: true})
    }
    console.log(data)
  }

  render() {
    const {
      username,
      password,
      showPassword,
      errorMsg,
      errorMSgShow,
    } = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <ContextConsumer.Consumer>
        {value => {
          const {lightMode, changeTab} = value
          return (
            <LoginCon lightMode={lightMode}>
              <LoginCard onSubmit={this.submitForm} lightMode={lightMode}>
                <LogoImg
                  src={
                    lightMode
                      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                  }
                  alt="website logo"
                />
                <InputCon>
                  <Input>
                    <InputLabel htmlFor="Username">USERNAME</InputLabel>
                    <InputEle
                      lightMode={lightMode}
                      onChange={this.updateUsername}
                      value={username}
                      placeholder="Username"
                      type="text"
                      id="Username"
                    />
                  </Input>
                  <Input>
                    <InputLabel htmlFor="Password">PASSWORD</InputLabel>
                    <InputEle
                      lightMode={lightMode}
                      onChange={this.updatePassword}
                      value={password}
                      placeholder="Password"
                      type={showPassword ? 'text' : 'password'}
                      id="Password"
                    />
                  </Input>
                  <ShowPasswordCon>
                    <CheckBoxInput
                      onClick={this.showPassword}
                      type="checkbox"
                      id="showPassword"
                    />
                    <CheckBoxLabel htmlFor="showPassword">
                      Show Password
                    </CheckBoxLabel>
                  </ShowPasswordCon>
                </InputCon>
                <LoginBtnCon>
                  <LoginBtn type="submit" onClick={changeTab}>
                    Login
                  </LoginBtn>
                  <ErrorMsg>{errorMSgShow ? `*${errorMsg}` : ''}</ErrorMsg>
                </LoginBtnCon>
              </LoginCard>
            </LoginCon>
          )
        }}
      </ContextConsumer.Consumer>
    )
  }
}
export default LoginRoute
