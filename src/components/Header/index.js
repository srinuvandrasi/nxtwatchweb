import Cookies from 'js-cookie'
import {withRouter, Link} from 'react-router-dom'

import {
  IoSunnyOutline,
  IoMenu,
  IoLogOutOutline,
  IoClose,
  IoGameController,
} from 'react-icons/io5'

import {FaRegMoon} from 'react-icons/fa'
import {IoMdHome} from 'react-icons/io'

import {HiOutlineFire} from 'react-icons/hi'

import {RiPlayListAddFill} from 'react-icons/ri'

import Popup from 'reactjs-popup'

import ContextConsumer from '../../context/ContextConsumer'

import 'reactjs-popup/dist/index.css'

import {
  HeaderCon,
  LogoCon,
  WebLogo,
  ModeCon,
  ProfileLogoCon,
  ProfileLogo,
  MenuCon,
  Menu,
  MenuBtnCon,
  ListCon,
  ListItem,
  ItemName,
  LogoutBtnBig,
  LogoutBtnCon,
  LogoutBtn,
  LogoutIconCon,
  PopCon,
  CloseBtn,
  MenuColseBtnCon,
  MenuBtnConWidth,
  ConfirmBtn,
  PopMsg,
  BtnCon,
  ModeBtn,
  PopLogout,
} from './styledComponents'

const routeDetails = [
  {id: 'HOME', displayText: 'Home', icon: IoMdHome, link: '/'},
  {
    id: 'TRENDING',
    displayText: 'Trending',
    icon: HiOutlineFire,
    link: '/trending',
  },
  {
    id: 'GAMING',
    displayText: 'Gaming',
    icon: IoGameController,
    link: '/gaming',
  },
  {
    id: 'SAVEDVIDEOS',
    displayText: 'Saved videos',
    icon: RiPlayListAddFill,
    link: '/saved-videos',
  },
]

const Header = props => {
  const logout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <ContextConsumer.Consumer>
      {value => {
        const {lightMode, onChangeMode, activeTab, changeTab} = value
        return (
          <HeaderCon lightMode={lightMode}>
            <LogoCon>
              <Link to="/">
                <WebLogo
                  src={
                    lightMode
                      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                  }
                  alt="website logo"
                />
              </Link>
            </LogoCon>
            <ModeCon>
              <ModeBtn data-testid="theme" onClick={onChangeMode}>
                {lightMode ? (
                  <IoSunnyOutline color="#ffffff" fontSize="24px" />
                ) : (
                  <FaRegMoon color="#000000" fontSize="24px" />
                )}
              </ModeBtn>

              <ProfileLogoCon>
                <ProfileLogo
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                />
              </ProfileLogoCon>
              <MenuCon>
                <PopCon className="popup-container">
                  <Popup
                    modal
                    trigger={
                      <MenuBtnCon>
                        <IoMenu
                          fontSize="28px"
                          color={lightMode ? '#cccccc' : '#0f0f0f'}
                        />
                      </MenuBtnCon>
                    }
                  >
                    {close => (
                      <>
                        <Menu lightMode={lightMode}>
                          <MenuColseBtnCon lightMode={lightMode}>
                            <MenuBtnConWidth>
                              <MenuBtnCon
                                type="button"
                                className="trigger-button"
                                onClick={() => close()}
                              >
                                <IoClose
                                  color={lightMode ? '#ffffff' : '#000000'}
                                  fontSize="24px"
                                />
                              </MenuBtnCon>
                            </MenuBtnConWidth>

                            <ListCon>
                              {routeDetails.map(eachRoute => (
                                <Link to={eachRoute.link}>
                                  <ListItem
                                    key={eachRoute.id}
                                    IsActive={activeTab === eachRoute.id}
                                    onClick={() => changeTab(eachRoute.id)}
                                  >
                                    {activeTab === eachRoute.id ? (
                                      <>
                                        <eachRoute.icon
                                          fontSize="24px"
                                          color="#ff0b37"
                                        />
                                        <ItemName
                                          IsActive={activeTab === eachRoute.id}
                                          lightMode={lightMode}
                                        >
                                          {eachRoute.displayText}
                                        </ItemName>
                                      </>
                                    ) : (
                                      <>
                                        <eachRoute.icon
                                          fontSize="24px"
                                          color={
                                            lightMode ? '#616e7c' : '#231f20'
                                          }
                                        />
                                        <ItemName
                                          IsActive={activeTab === eachRoute.id}
                                          lightMode={lightMode}
                                          key={eachRoute.id}
                                        >
                                          {eachRoute.displayText}
                                        </ItemName>
                                      </>
                                    )}
                                  </ListItem>
                                </Link>
                              ))}
                            </ListCon>
                          </MenuColseBtnCon>
                        </Menu>
                      </>
                    )}
                  </Popup>
                </PopCon>
              </MenuCon>
              <PopCon className="popup-container">
                <Popup
                  modal
                  trigger={
                    <LogoutBtn type="button" lightMode={lightMode}>
                      Logout
                    </LogoutBtn>
                  }
                >
                  {close => (
                    <PopLogout lightMode={lightMode}>
                      <div>
                        <PopMsg lightMode={lightMode}>
                          Are you sure, you want to logout?
                        </PopMsg>
                      </div>
                      <BtnCon>
                        <CloseBtn
                          type="button"
                          className="trigger-button"
                          onClick={() => close()}
                          lightMode={lightMode}
                        >
                          Cancel
                        </CloseBtn>
                        <ConfirmBtn
                          type="button"
                          className="trigger-button"
                          onClick={logout}
                          lightMode={lightMode}
                        >
                          Confirm
                        </ConfirmBtn>
                      </BtnCon>
                    </PopLogout>
                  )}
                </Popup>
              </PopCon>
            </ModeCon>
          </HeaderCon>
        )
      }}
    </ContextConsumer.Consumer>
  )
}
export default withRouter(Header)
