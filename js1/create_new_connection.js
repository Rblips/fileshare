var create_new_connection_btn = document.getElementById("create_new_connection_btn");

create_new_connection_btn.addEventListener("click", function () {
    var confirm1 = confirm("Do you want to close this connection and create a new connection");
    // function closePeer() {
    //     if (peer) {
    //         peer.destroy(); // Close the peer and all its connections
    //         console.log('Peer instance closed.');
    //         open_joining_screen();
    //         createPeer();
    //     } else {
    //         open_joining_screen();
    //         createPeer();
    //         console.log('Peer instance is not initialized or already closed.');
    //     }
    // }
    // if (confirm1) {
    //     if (conn && conn.open) {
    //         conn.close(); // Close the connection
    //         closePeer();
    //         console.log('Connection to peer closed.');
    //     } else {
    //         closePeer();
    //         console.log('Connection is already closed or not established.');
    //     }
    // }
    if (confirm1) {
        window.location.reload(true);

        // Replace the current entry in the history stack
        history.replaceState(null, null, window.location.href);
    }
});