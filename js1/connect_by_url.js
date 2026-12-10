let url_data = new URLSearchParams(location.search);
if (url_data.has('peer_id')) {
  var peer_id = url_data.get('peer_id');
  console.log('Peer ID: ', peer_id);
  function waitForTrue() {
    const interval = setInterval(() => {
      if (isPeerOpen) {
        clearInterval(interval); // Stop checking once the condition is met
        // conn = peer.connect(peer_id);

        // conn.on("open", function () {
        //   f_peer_id = peer_id;
        //   f_peer_id_inp = "";
        //   open_share_screen(f_peer_id);
        //   conn_data();
        // });
        connectToPeer(peer_id);
      }
    }, 1000); // Check every1 second
  }

  // Start waiting
  waitForTrue();
}