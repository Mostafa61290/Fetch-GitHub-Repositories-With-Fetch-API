//main variables 

let theInput = document.querySelector(".repos-container .get-repos input");
let getButton = document.querySelector(".repos-container .get-repos .get-button");
let reposData = document.querySelector(".repos-container .show-repos");


getButton.onclick = function () {
    getRepos();
}

// fucntion to get repos from github api
function getRepos() {

    if (theInput.value == "") {
        // console.log("please write github username"); // test 
        reposData.innerHTML = "<span>Please write github username</span>";
    } else {
        // console.log(theInput.value); // test
        fetch(`https://api.github.com/users/${theInput.value}/repos`)
            .then((response) => {
                return response.json();
            }). then((repositors) => {
                // console.log(repositors); // test
                // empty the container
                reposData.innerHTML = "";  // make the container empty before adding new repos 
                // loop on repos
                repositors.forEach(repo => {
                    // print the name of the repo
                    // console.log(repo.name); // test
                    // create the main div element
                    let mainDiv = document.createElement("div");
                    // create text node with repo name
                    let repoName = document.createTextNode(repo.name);
                    // append the text to the main div
                    mainDiv.appendChild(repoName);

                    // create sidwe div element to hold the stars count and the link
                    let sideDiv = document.createElement("div");

                    sideDiv.className = "side-div"; // add class to the side div

                     // add startrs count 
                    let starcount = document.createElement("span"); // create the star count element
                    let starcountText = document.createTextNode(`Stars ${repo.stargazers_count}`); // create text node with star count
                    starcount.appendChild(starcountText);

                    // append the star count to the side div
                    sideDiv.appendChild(starcount);

                   // mainDiv.appendChild(sideDiv); // append the side div to the main div

                    // create the link element
                    let theUrl = document.createElement("a");
                    // create text node with repo url
                    let theUrlText = document.createTextNode("Visit");
                    // append the text to the link
                    theUrl.appendChild(theUrlText);
                    // add href attribute to the link
                    theUrl.href = `https://github.com/${theInput.value}/${repo.name}`;

                    // set the target attribute to _blank to open the link in a new tab
                    theUrl.setAttribute("target", "_blank");

                    sideDiv.appendChild(theUrl); // append the link to the side div
                    mainDiv.appendChild(sideDiv); // append the side div to the main div
                    // append the link to the main div
                    //mainDiv.appendChild(theUrl);

                   

                    // add class to main div
                    mainDiv.className = "repo-box";
                    


                    // append the main div to the container
                    reposData.appendChild(mainDiv);

                });
            
            })

    }

}