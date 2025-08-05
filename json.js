let url = "http://universities.hipolabs.com/search?name=";

let btn = document.querySelector("button");

btn.addEventListener("click", ()=>{
    let inp = document.querySelector("input").value;
    getCol(inp);
})

async function getCol(country) {
    let colArrdata = await axios.get(url + country);
    listCol(colArrdata.data);
}

function listCol(colArr){
    ulList = document.querySelector("#lists");
    for(col of colArr){
        li = document.createElement("li");
        li.innerText = col.name;
        ulList.append(li);
    }
}