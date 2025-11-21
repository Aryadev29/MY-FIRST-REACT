import React from 'react'
function app1(newPrint){
  return newPrint
}
const App = () => {
  const l1 = <h2>Hello</h2>
  const l2 = app1('hello')
  return(
    <>
    <div id='parent'>
      App
      <p id="child1"> HELLO </p>
      <p id="child2"> {l1} </p>
      <p id="child3"> {l2} </p>
    </div>
    </>
    // cannot use two divs , so we use fragments
    
  )
}
export default App