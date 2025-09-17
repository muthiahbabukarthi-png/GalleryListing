import {Component} from "react"

export class GalleryListing extends Component{
     constructor(){
          super()

          this.state = {
               imagesArr : [
                    "./src/img/1.jpg","./src/img/2.jpg","./src/img/1.jpg","./src/img/2.jpg","./src/img/1.jpg","./src/img/2.jpg", "./src/img/1.jpg","./src/img/2.jpg","./src/img/1.jpg","./src/img/2.jpg", "./src/img/1.jpg","./src/img/2.jpg","./src/img/2.jpg", "./src/img/1.jpg","./src/img/2.jpg"
               ]
          }
     }

     render(){
          return <div>
               {this.state.imagesArr.length > 0 ?
                    (this.state.imagesArr.map((value, index) => {
                         return <div key={index} style={{ float: "left", padding: "10px" }}>
                              <img src={value}  style={{ width: "auto", height: "100px" }} />
                         </div>
                    }
                    ))
               :
                    (<h1>No images Listing</h1>)
               }
          </div>
     }


}