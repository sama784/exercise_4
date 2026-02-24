

function togglePopup() {
    popupEle.classList.toggle("show");
    popupBox.addEventListener("click", function (e) {
        e.stopPropagation();
    });
}

function updateIndicators() {
    document.querySelector(".indicators li.active").classList.remove("active");
    popupIndicators[currentImgIndex].classList.add("active");

}



