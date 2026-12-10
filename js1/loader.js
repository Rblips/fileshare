var loader = document.querySelector(".loader");

function toggle_loader(e) {
    if(e == "show"){
        loader.classList.add('loader_active');
    }else{
        loader.classList.remove('loader_active');
    }
}
