import Weather from "./Weather";
import Usestate from "./hooks/Usestate"
import Useeffect from "./hooks/Useeffect"
import Useref from "./hooks/Useref"
import Usememo from "./hooks/Usememo"
import Usecallback from "./hooks/Usecallback"
import Footer from "./context/Footer";
import Profile from "./context/Profile";
import Usereducer from "./hooks/Usereducer";
import Uselayouteffect from "./hooks/Uselayouteffect";
import Customhook from "./custom/Customhook";



function App() {

  return (
    <>
    < Usestate />
    <hr />
    < Useeffect />
    <hr />
    < Useref />
    <hr />
    <Usememo />
    <hr />
    < Usecallback />
    <hr />
    <Profile />
    <Footer />
    <hr />
    <Usereducer />
    <hr />
    < Uselayouteffect />
    <hr />
    <Customhook />
<Weather />
    </>
  )
}

export default App



