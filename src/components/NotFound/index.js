import ContextConsumer from '../../context/ContextConsumer'

import Header from '../Header'

import SideNavbar from '../SideNavbar'

import {
  NotFoundCon,
  TrendingCon,
  TrendingBottom,
  OnNavBar,
  NotFoundImg,
  NotFoundHeading,
  NotFoundDes,
} from './styledComponents'

const NotFound = () => (
  <ContextConsumer.Consumer>
    {value => {
      const {lightMode} = value
      return (
        <TrendingCon lightMode={lightMode}>
          <Header />
          <TrendingBottom>
            <OnNavBar>
              <SideNavbar />
            </OnNavBar>
            <NotFoundCon lightMode={lightMode}>
              <NotFoundImg
                src={
                  lightMode
                    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
                    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
                }
                alt="not found"
              />
              <NotFoundHeading lightMode={lightMode}>
                Page Not Found
              </NotFoundHeading>
              <NotFoundDes lightMode={lightMode}>
                We are sorry, the page you requested could not be found.
              </NotFoundDes>
            </NotFoundCon>
          </TrendingBottom>
        </TrendingCon>
      )
    }}
  </ContextConsumer.Consumer>
)

export default NotFound
