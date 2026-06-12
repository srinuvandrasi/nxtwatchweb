import React from 'react'

import {IoMdHome} from 'react-icons/io'
import {IoGameController} from 'react-icons/io5'

import {HiOutlineFire} from 'react-icons/hi'

import {RiPlayListAddFill} from 'react-icons/ri'

const ContextConsumer = React.createContext({
  lightMode: true,
  onChangeMode: () => {},
  bannerVal: () => true,
  deleteBanner: () => {},
  searchVal: '',
  updateSearch: () => {},
  activeTab: 'HOME',
  saveVideosList: [],
  saveVideo: () => {},
  changeTab: () => {},
  routeDetails: [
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
  ],
})

export default ContextConsumer
