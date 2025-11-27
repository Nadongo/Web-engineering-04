let number = 0;
let data = [];
const videoArea = document.getElementById("video");
const titleArea = document.getElementById("title");
const contentArea = document.getElementById("content");
const button = document.getElementById("btn");

function getData() {

  //XMLHttpRequest setup
  const request = new XMLHttpRequest();
  request.onreadystatechange = function(){

    if (request.readyState == 4) {
      if (request.status == 200) {

        data = request.response;
        updateVideo();
      }
    }
  }

  request.open("GET", "ajax.json");
  request.responseType = "json";
  request.send(null);
}

//Function to update DOM to avoid code repetition
function updateVideo() {
  titleArea.innerHTML = data[number].title;
  contentArea.innerHTML = data[number].content;
  videoArea.setAttribute("src", data[number].url);

  number == 2 ? number = 0 : number++;
}

function changeVideo() {
  button.addEventListener('click', e => {
    if (data.length == 0) {
      getData();
    } else {
      updateVideo();
    }
  });
}

window.onload = changeVideo;





//using JQuery
// $(function () {
//   const button = $("btn");
//   const videoArea = $("video");
//   const titleArea = $("title");
//   const contentArea = $("content");

//   let number = 0;

//   function getData() {
//     button.click (function (){
//       $.ajax('ajax.json', {
//         type:'GET',
//         success: function (data) {
//           titleArea.html(data[number].title);
//           contentArea.html(data[number].content);
//           videoArea.attr('src',data[number].url);

//           number == 2 ? number = 0 : number++;
//         },
//       })
//     });
//   };

//   getData();

// })