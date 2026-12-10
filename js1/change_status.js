function change_status(e1,e2){

    // Hide all screens
    const status_divs = document.querySelectorAll('.status');
    status_divs.forEach(status => status.classList.remove('active_status'));

    // Show the selected status
    const status1 = document.querySelector('.status_div'+e1);
    status1.classList.add('active_status');
    if(e1 == "3" && e2 != "NULL"){
        document.getElementById('status_p').innerHTML = e2;
    }
}