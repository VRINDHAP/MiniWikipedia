let input=document.getElementById('searchInput');
let resultBody=document.getElementById('searchResults');
let spinner=document.getElementById('spinner');
function append(x){
    
    let {title, link, description}=x;
    let resultItemEl = document.createElement("div");
  resultItemEl.classList.add("result-item");

  let titleEl = document.createElement("a");
  titleEl.href = link;
  titleEl.target = "_blank";
  titleEl.textContent = title;
  titleEl.classList.add("result-title");
  resultItemEl.appendChild(titleEl);

  let titleBreakEl = document.createElement("br");
  resultItemEl.appendChild(titleBreakEl);

  let urlEl = document.createElement("a");
  urlEl.classList.add("result-url");
  urlEl.href = link;
  urlEl.target = "_blank";
  urlEl.textContent = link;
  resultItemEl.appendChild(urlEl);

  let linkBreakEl = document.createElement("br");
  resultItemEl.appendChild(linkBreakEl);

  let descriptionEl = document.createElement("p");
  descriptionEl.classList.add("link-description");
  descriptionEl.textContent = description;
  resultItemEl.appendChild(descriptionEl);

  resultBody.appendChild(resultItemEl);
}
function displayResult(search_results){
    spinner.classList.add('d-none');
    for(let x of search_results){
        append(x);
    }
}
function searchFunction(event){
    if(event.key==="Enter"){
        spinner.classList.remove('d-none');
        resultBody.textContent="";
        let searchInput=input.value;
        let url="https://apis.ccbp.in/wiki-search?search="+searchInput;
        let options={
            method:"GET"
        };
        fetch(url,options)
        .then(function(response){
            return response.json()
        }).then(function(a){
            let {search_results}=a;
            displayResult(search_results);
        })
    }
}


input.addEventListener('keydown',searchFunction);