import "./music.css";
import "/node_modules/@fortawesome/fontawesome-free/css/all.min.css"
class Playlist{
    constructor()
    {
        this.content={};
    }
    add(file,name)
    {
        if (this.content[item.name])
            {
                console.log("ERROR: Preexisting Song")
            }
            else
                {
                    this.content[item.name]=name;
                    this.content[item.name]["name"]=name;
                    this.content[item.name]["file"]=file;
                    this.content[item.name]["likes"]=0;
                }
            }
            sbt(item)
            {
                if (this.content[item.name])
                    {
                        delete this.content[item.name]
                    }
        else
            {
                console.log("ERROR: Song not found!")
            }
        }
        show()
        {
            console.log("Playlist: ",this.content)
        }
    }
const playlist = new Playlist();
    
function swap() {
    if (document.querySelector("body").classList.contains("dark")) {
        document.querySelector("body").classList.remove("dark");
        document.querySelector("body").classList.add("light");
    } else {
        document.querySelector("body").classList.remove("light");
        document.querySelector("body").classList.add("dark");
    }
}
document.getElementById("#color").addEventListener("click", swap);

let song = document.querySelector("audio");
document.querySelector("#song").addEventListener("submit", function (event) {
    event.preventDefault();
    //prevent default stops page reload on submit
    let audioFile = document.querySelector("#file");
    console.log(audioFile);
    song.src = audioFile;
    let audioName = document.querySelector("#name")
    playlist.add(audioFile, audioName)
});