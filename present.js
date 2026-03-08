
var to = 'Nhóc Ác';
var gift_url = 'https://www.youtube.com/watch?v=Iz2-sUY91_c';
var gift_image_url = 'thienthan.jpg';



var nametag = document.getElementById("nametag");
var present = document.getElementById("present");
var presentImage = document.getElementById("present-image");


function init() {
  
  var _giftLink, 
      _giftImg;
  
  if (gift_url) {
    _giftLink = document.createElement("a");
    _giftLink.href = gift_url;
    _giftLink.target = "_blank";
    presentImage.appendChild(_giftLink);
  }
  
  if (gift_image_url) {
    _giftImg = document.createElement("img");
    _giftImg.src = gift_image_url;
    if(_giftLink) {
      _giftLink.appendChild(_giftImg);
    } else {
      presentImage.appendChild(_giftImg);
    }
  }
    
  let musicPlayed = false;
  present.addEventListener("click", function(e){
    present.classList.toggle("open");
    document.getElementById("card").classList.toggle('card_show');

    // Bật nhạc từ YouTube (chỉ chèn 1 lần)
    if (!musicPlayed && gift_url.includes("youtube.com")) {
      musicPlayed = true;
      let videoId = gift_url.split("v=")[1];
      let ampersandPosition = videoId.indexOf('&');
      if (ampersandPosition !== -1) {
        videoId = videoId.substring(0, ampersandPosition);
      }
      
      let iframe = document.createElement("iframe");
      // Thu nhỏ iframe lại 1 pixel để lách luật chặn thẻ ẩn của bộ duyệt
      iframe.style.position = "absolute";
      iframe.style.width = "1px";
      iframe.style.height = "1px";
      iframe.style.opacity = "0";
      iframe.src = "https://www.youtube.com/embed/" + videoId + "?autoplay=1&loop=1&playlist=" + videoId;
      iframe.allow = "autoplay";
      document.body.appendChild(iframe);
    }
  }, false);
  
  
  
  nametag.innerText = to;
}

init();

