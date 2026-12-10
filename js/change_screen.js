function open_share_screen(f_peer_id) {
    f_peer_id1 = f_peer_id.split("-");
    f_peer_id2 = f_peer_id1[0];

    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active_screen'));

    // Show the selected screen
    const share_screen = document.querySelector('.share_screen');
    share_screen.classList.add('active_screen');

    document.getElementById("f_peer_id_p").innerHTML = f_peer_id2;
}

function open_joining_screen() {

    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active_screen'));

    // Show the selected screen
    const share_screen = document.querySelector('.joining_screen');
    share_screen.classList.add('active_screen');
}