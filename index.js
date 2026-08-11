var allImgs = Array.from(document.querySelectorAll(".content img"))

var lightBoxContainer = document.getElementById("lighboxcontainer")

var lightBox = document.getElementById("lightbox")

var prevBtn = document.getElementById("prev-btn")

var nextBtn = document.getElementById("next-btn")

var closeBtn = document.getElementById("close-btn")

var index



for (var i = 0; i < allImgs.length; i++) {



    allImgs[i].addEventListener("click", function (e) {



        lightBoxContainer.classList.replace("d-none", "d-flex")


        var imgUrl = e.target.getAttribute("src")


        lightBox.style.backgroundImage = `url(${imgUrl})`


        index = allImgs.indexOf(e.target)

        console.log(index);



    })

}


function closeSlider() {

    lightBoxContainer.classList.replace("d-flex", "d-none")

}

function nextSlider() {

    index++

    if (index >= allImgs.length) {

        index = 0
    }

    var imgUrl = allImgs[index].getAttribute("src")

    lightBox.style.backgroundImage = `url(${imgUrl})`


}

function prevSlider() {


    index--

    if (index < 0) {

        index = allImgs.length - 1
    }

    var imgUrl = allImgs[index].getAttribute("src")

    lightBox.style.backgroundImage = `url(${imgUrl})`


}


closeBtn.addEventListener("click", function () {

    closeSlider()
})

nextBtn.addEventListener("click", function () {

    nextSlider()
})

prevBtn.addEventListener("click", function () {

    prevSlider()
})


document.addEventListener("keyup", function (e) {

    if (lightBoxContainer.classList.contains("d-flex")) {

        switch (e.key) {

            case "ArrowLeft":
                prevSlider()
                break;

            case "ArrowRight":
                nextSlider()
                break;

            case "Escape":
                closeSlider()
                break;


        }

    }

})



lightBoxContainer.addEventListener("click", closeSlider);


// ana hena lw msh 3amel stop stopPropagation , el child aw el grandchild hytl3o ll parent f y2flo brdo el page w dah msh 3ayzo
// f bagy henaa a2oloo mt3mlsh el click 3la dahh y3ny mtwslsh el action ll parent bta3akk f mahma ados msh hy2fl mn gowa el sooraa

lightBox.addEventListener("click", function (e) {
    e.stopPropagation();
});








