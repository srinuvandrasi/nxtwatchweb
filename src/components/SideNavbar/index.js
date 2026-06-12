import {Link} from 'react-router-dom'

import {IoMdHome} from 'react-icons/io'
import {IoGameController} from 'react-icons/io5'

import {HiOutlineFire} from 'react-icons/hi'

import {RiPlayListAddFill} from 'react-icons/ri'

import ContextConsumer from '../../context/ContextConsumer'

import {
  NavCon,
  ListCon,
  ListItem,
  ItemName,
  ContactCon,
  ContactHeading,
  LogosCon,
  ContactIcon,
  ContactDes,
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

const SideNavbar = () => (
  <ContextConsumer.Consumer>
    {value => {
      const {lightMode, activeTab, changeTab} = value
      return (
        <NavCon lightMode={lightMode}>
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
                      <eachRoute.icon fontSize="24px" color="#ff0b37" />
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
                        color={lightMode ? '#616e7c' : '#231f20'}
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
          <ContactCon>
            <ContactHeading lightMode={lightMode}>CONTACT US</ContactHeading>
            <LogosCon>
              <ContactIcon
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
              />
              <ContactIcon
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
              />
              <ContactIcon
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linked in logo"
              />
            </LogosCon>
            <ContactDes lightMode={lightMode}>
              Enjoy! Now to see your channels and recommendations!
            </ContactDes>
          </ContactCon>
        </NavCon>
      )
    }}
  </ContextConsumer.Consumer>
)

export default SideNavbar
