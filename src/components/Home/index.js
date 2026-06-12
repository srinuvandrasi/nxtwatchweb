import {IoClose} from 'react-icons/io5'

import Header from '../Header'

import SideNavbar from '../SideNavbar'

import VideosList from '../VideosList'

import ContextConsumer from '../../context/ContextConsumer'

import {
  HomeCon,
  HomeBottom,
  HomeResultCon,
  BannerCon,
  BannerLogoCon,
  BannerLogo,
  BannerCloseBtn,
  BannerDes,
  BannerBtn,
  OnNavBar,
} from './styledComponents'

const Home = () => (
  <ContextConsumer.Consumer>
    {value => {
      const {lightMode, bannerVal, deleteBanner} = value
      return (
        <HomeCon data-testid="home" lightMode={lightMode}>
          <Header />
          <HomeBottom>
            <OnNavBar>
              <SideNavbar />
            </OnNavBar>
            <HomeResultCon>
              {bannerVal && (
                <BannerCon data-testid="banner">
                  <BannerLogoCon>
                    <BannerLogo
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                      alt="nxt watch logo"
                    />

                    <BannerCloseBtn data-testid="close" onClick={deleteBanner}>
                      <IoClose fontSize="20px" />
                    </BannerCloseBtn>
                  </BannerLogoCon>
                  <BannerDes>
                    Buy Nxt Watch Premium prepaid plans with UPI
                  </BannerDes>
                  <BannerBtn>GET IT NOW</BannerBtn>
                </BannerCon>
              )}
              <VideosList />
            </HomeResultCon>
          </HomeBottom>
        </HomeCon>
      )
    }}
  </ContextConsumer.Consumer>
)

export default Home
