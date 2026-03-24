function storeViewedVideos() {
  const sessionItems = sessionStorage.viewedItems
  const localItems = localStorage.dumpertPlusPlusViewedItems

  if (sessionItems && localItems) {
    const merged = mergeArraysToString(sessionItems.split(','), localItems.split(','))
    localStorage.dumpertPlusPlusViewedItems = merged
    sessionStorage.viewedItems = merged
  } else if (sessionItems) {
    localStorage.dumpertPlusPlusViewedItems = sessionItems
  } else if (localItems) {
    sessionStorage.viewedItems = localItems
  }
}

function mergeArraysToString(viewItems, localItems){
  return [...new Set([...viewItems, ...localItems])].toString()
}

function scrollToLocation(){
  window.scroll({
    top: getScrollLocation(),
    left: 0,
    behavior: 'auto'
  })
}

function setScrollLocation(){
  if (this.scrollY !== 0) {
    sessionStorage.dumpertPlusPlusScrollLocation = this.scrollY
  }
}

function getScrollLocation(){
  return sessionStorage.dumpertPlusPlusScrollLocation ? sessionStorage.dumpertPlusPlusScrollLocation : 1
}

window.addEventListener('beforeunload', storeViewedVideos)
window.addEventListener('pagehide', storeViewedVideos)
window.addEventListener('pageshow', storeViewedVideos)
window.addEventListener('popstate', storeViewedVideos)
window.addEventListener('visibilitychange', storeViewedVideos)
window.addEventListener('click', storeViewedVideos)
window.addEventListener('scroll', setScrollLocation)
window.addEventListener('fullscreenchange', scrollToLocation)

storeViewedVideos()

// console.log('dikke tieten')
