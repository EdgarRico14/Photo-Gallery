
function upDate(previewPic){
    console.log("Inside upDate function");
    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
    document.getElementById("image").innerHTML = previewPic.alt;
    document.getElementById("image").style.backgroundSize= "cover";

}

function unDo(){
    console.log("Inside unDo function");
	document.getElementById("image").style.backgroundImage = "url('')";	
    document.getElementById("image").innerHTML = "Hover over an image below to display here.";
}

function randomize(){
    console.log("Inside randomize function");
    imgArray = ['leo-as-a-big-girl.jpg', 'leo-as-a-big-girl2.jpg', 'leo-surprised.jpg', 'leo-into-a-frog.jpg', 'leo-getting-mad.jpg', 
        'leo-in-his-mini-wheel.jpg','leo-in-his-wheel.jpg', 'leo-in-my-hand.jpg', 'leo-bored.jpg'];
    altImageArray = ["Leo as a big girl", "Leo as a big girl 2", "Leo surprised", "Leo inside the frog", "Leo getting mad",
        "Leo in his mini wheel", "Leo in his wheel", "Leo in my hand", "Bored Leo"];

    currentImage = document.querySelectorAll('.flex img');
    for (var i = 0; i < currentImage.length; i++){
        
        var randomIndex = Math.floor(Math.random() * imgArray.length);
        randomImg = "images/" + imgArray[randomIndex];

        currentImage[i].src = randomImg;
        currentImage[i].setAttribute("tabindex", "0");
        currentImage[i].setAttribute("alt", altImageArray[randomIndex]);
    }
}