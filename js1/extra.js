function copy_peer_id() {
    var my_peer_id_p = document.getElementById("my_peer_id_p").innerHTML;
    navigator.clipboard.writeText(my_peer_id_p).then(() => {
        $.notify("Peer Id Copied", "success");
    }, () => {
        // console.error('Failed to copy');
        $.notify("Failed to copy", "warning");
        // alert("Failed to copy");
        /* Rejected - text failed to copy to the clipboard */
    });
}

var f_peer_id_inp = document.getElementById("f_peer_id_inp");
f_peer_id_inp.addEventListener("keypress", function (event) {
    // If the user presses the "Enter" key on the keyboard
    if (event.key === "Enter") {
        // Cancel the default action, if needed
        event.preventDefault();
        // Trigger the button element with a click
        document.getElementById("connect_btn").click();
    }
});