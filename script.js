let movies=[];
const input=document.getElementById("movie input");
const addBtn=document.getElementById("addBtn");
const movieList=document.getElementById("movieList");
addBtn.addEventListener("click",()=>{const movieName=input.Value.trim();
    if(movieName===''){
        alert("please enter a movie name!");
        return;
    }
    movies.push(movieName);
    updateList();
    input.value="";
});
function updateList(){
    moviesList.innerHtml="";
    movies.forEach(movie=>{
        const li=document.createElement("Li");
        li.text content=movie;
        movieList.appendChild(li);
    });
}