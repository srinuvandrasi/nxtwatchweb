import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'

import Cookies from 'js-cookie'

import './App.css'

import LoginRoute from './components/LoginRoute'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import VideoItemDetails from './components/VideoItemDetails'
import SavedVideos from './components/SavedVideos'
import NotFound from './components/NotFound'

import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'

import ContextConsumer from './context/ContextConsumer'

// Replace your code here
class App extends Component {
  state = {
    lightMode: false,
    bannerVal: true,
    searchVal: '',
    activeTab: Cookies.get('active_tab'),
    saveVideosList: [],
  }

  changeMode = () => {
    this.setState(prevSt => ({lightMode: !prevSt.lightMode}))
  }

  deleteBanner = () => {
    this.setState({bannerVal: false})
  }

  updateSearchVal = event => {
    this.setState({searchVal: event.target.value})
  }

  updateTab = id => {
    if (id === undefined) {
      Cookies.remove('active_tab')
    }
    Cookies.set('active_tab', id, {expires: 30, path: '/'})

    this.setState({activeTab: id})
  }

  updateSavedVideosList = videoDetails => {
    const {saveVideosList} = this.state
    const includes = saveVideosList.some(
      eachVideo => eachVideo.id === videoDetails.id,
    )
    const removedList = saveVideosList.filter(
      eachVideo => eachVideo.id !== videoDetails.id,
    )
    console.log(includes)
    if (!includes) {
      this.setState(prevSt => ({
        saveVideosList: [...prevSt.saveVideosList, videoDetails],
      }))
    } else {
      this.setState({saveVideosList: removedList})
    }
  }

  render() {
    const {
      lightMode,
      bannerVal,
      searchVal,
      activeTab,
      saveVideosList,
    } = this.state
    return (
      <ContextConsumer.Provider
        value={{
          lightMode,
          onChangeMode: this.changeMode,
          bannerVal,
          deleteBanner: this.deleteBanner,
          searchVal,
          updateSearch: this.updateSearchVal,
          activeTab,
          changeTab: this.updateTab,
          saveVideosList,
          saveVideo: this.updateSavedVideosList,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginRoute} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemDetails}
          />
          <ProtectedRoute exact path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </ContextConsumer.Provider>
    )
  }
}

export default App
