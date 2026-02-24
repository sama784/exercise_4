let popupKeys = document.querySelectorAll("#Gallery .item i"),
    popupEle = document.querySelector(".popup"),
    popupBox = popupEle.querySelector(".box"),
    popupImg = popupEle.querySelector("img"),
    currentImgIndex,
    imgsList = document.querySelectorAll("#Gallery img"),
    nextPopup = popupEle.querySelector(".next"),
    prevPopup = popupEle.querySelector(".prev"),
    closePopup = popupEle.querySelector(".close"),
    popupIndicatorsContainer = popupEle.querySelector("ul");


for (let i = 0; i < imgsList.length; i++) {
    let newIndicator = document.createElement("li");

    newIndicator.textContent = i +1;

    if (i != imgsList.length - 1){
        newIndicator.classList.add("me-2");
    }

    popupIndicatorsContainer.append()
}

let popupIndicators = popupEle.querySelectorAll(".indicators li");

popupKeys.forEach(function (popupKey) {
    popupKey.addEventListener("click", function (e) {
        let currentImg = popupKey.parentElement.previousElementSibling,
            currentImgSrc = currentImg.getAttribute("src");

        currentImgIndex = +currentImg.dataset.index - 1;

        updateIndicators();

        popupImg.setAttribute("src", currentImgSrc);

        togglePopup();
    });
});

popupEle.addEventListener("click", togglePopup);
closePopup.addEventListener("click", togglePopup);

nextPopup.addEventListener("click", function () {

    currentImgIndex = (currentImgIndex + 1) % imgsList.length;

    let nextImgEle = imgsList[currentImgIndex],
        nextImgSrc = nextImgEle.getAttribute("src");

    popupImg.setAttribute("src", nextImgSrc);

    updateIndicators();
});

prevPopup.addEventListener("click", function (e) {

    currentImgIndex = (--currentImgIndex + imgsList.length) % imgsList.length;

    let prevImgIndex = currentImgIndex,
        prevImgEle = imgsList[prevImgIndex],
        prevImgSrc = prevImgEle.getAttribute("src");

    popupImg.setAttribute("src", prevImgSrc);

    updateIndicators();

});
