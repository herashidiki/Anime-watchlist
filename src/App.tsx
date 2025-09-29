
import Land from "./Landing"
import Nav from "./Navbar"
import {GradientButton ,Otherbtn} from"./Button"
import { AutoTypeBanner,ScrollingBanner } from "./Scroller"
import Section from "./NextSection"
import TailwindCards from "./Card"
import LastSection from "./Lastone"
import Footer from "./Footer"
 


function App(){
  return(
    <div className="min-h-screen bg-gray-900 text-white">
 <Nav />
 <GradientButton>  action to the drama a different world</GradientButton>
<AutoTypeBanner> https:// yokai.com</AutoTypeBanner>
 <Land />
                     <Otherbtn> anime to watch
                      </Otherbtn>    


    <ScrollingBanner> yokai.com</ScrollingBanner>   
    <Section />   
    <TailwindCards />
    <LastSection />
    <Footer />
    </div>
    
    
  )
}

export default App