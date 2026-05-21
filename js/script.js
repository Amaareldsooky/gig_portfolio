// button Fixed
let btn = document.getElementById('btn')
window.onscroll = function() {
    if(window.scrollY >= 500) {
        btn.style.display = 'block';
    }
    else {
        btn.style.display = 'none';
    }
}
btn.onclick = function() {
    scroll ({
        left:0,
        top:0,
        behavior:"smooth"
    })
}
let switchBtn = document.getElementById("switchCheckChecked");

switchBtn.addEventListener("change", function(){

    document.body.classList.toggle("dark");

});
