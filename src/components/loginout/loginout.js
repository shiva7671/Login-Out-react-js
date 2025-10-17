import {Component} from "react"
import "./loginout.css"
class Loginout extends Component{
    state={isLoggedIn:false}
    render(){
        const {isLoggedIn}=this.state
        return(
            <div>
                <h1 className="heading">Hello,User</h1>
                <div className="button-container">
                    {isLoggedIn && <button>Logout</button>}
                    {!isLoggedIn && <button>Login</button>}
                </div>
            </div>
        )

    }


}
export default Loginout