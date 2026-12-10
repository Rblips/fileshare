var lastPeerId = null;
var mylastPeerId = null;
var f_peer_id = null;
var peer = null;
var conn = null;
var reconnectInterval;
var isPeerOpen = false;
var isConnOpen = false;
var peerReconnectInterval;

function create_new_peer() {

    if (peer && !peer.destroyed) {
        peer.destroy();
        console.log('Peer instance destroyed. All connections closed.');
    }

    peer = new Peer();

    peer.on("open", function (id) {
        mylastPeerId = id;
        isPeerOpen = true;
        console.log("Connected to Signaling Server ID : " + id);
        document.getElementById("qrcode").innerHTML = "";
        var link1 = "http://192.168.1.5/PROJECTS/file_share_email/checkpoint2/index.html?peer_id=" + id;
        var qrcode = new QRCode("qrcode", {
            text: link1,
            width: 150,
            height: 150,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H,
        });

        var my_peer_id_p = document.querySelector("#my_peer_id_p");
        my_peer_id_p.innerHTML = id;
        toggle_loader("close");
        startReconnect();
    });

    peer.on("connection", function (c) {
        isConnOpen = true;
        conn = c;
        f_peer_id = conn.peer;
        open_share_screen(f_peer_id);
        conn_data();
    });


    peer.on('disconnected', function () {
        isPeerOpen = false;
        console.log('Disconnected from PeerJS server.');
        reconnectToPeerServer();
    });

    peer.on('close', function () {
        isPeerOpen = false;
        conn = null;
        console.log('!!! Closed !!! Connection destroyed. Please refresh');
    });

    peer.on('error', function (err) {
        isPeerOpen = false;
        console.error('Error with PeerJS server:', err);
        alert('Error with PeerJS server: ' + err);
        reconnectToPeerServer();
    });

}

function connectToPeer(other_peer_id) {

    if (conn && conn.open) {
        console.log('Connection is already open with peer:', conn.peer);
        return;
    } else {
        conn = peer.connect(other_peer_id);

        conn.on('open', function () {

            if (reconnectInterval) {
                clearInterval(reconnectInterval);
                reconnectInterval = null;
            }

            isConnOpen = true;

            f_peer_id = other_peer_id;
            open_share_screen(other_peer_id);
            conn_data();
        });

        conn.on('close', function () {
            isConnOpen = false;
            console.log('Connection to peer', conn.peer, 'closed.');
            alert('Connection to peer ' + conn.peer + ' closed.');
            startReconnect();
        });

        conn.on('error', function (err) {
            isConnOpen = false;
            console.error('Error with connection to peer:', err);
            alert('Error with connection to peer: ' + err);
            startReconnect();
        });
    }

}

function startReconnect() {
    if (isPeerOpen && f_peer_id != null) {
        if (!reconnectInterval) {
            reconnectInterval = setInterval(connectToPeer(f_peer_id), 5000);
        }
    } else {
        reconnectToPeerServer();
    }
}


function reconnectToPeerServer() {
    if (!isPeerOpen) {
        console.log('Attempting to reconnect to PeerJS server...');
        peer.reconnect();

        if (!peerReconnectInterval) {
            peerReconnectInterval = setInterval(function () {
                if (peer.disconnected) {
                    console.log('Reconnection attempt to PeerJS server failed. Retrying...');
                    peer.reconnect();
                    startReconnect();
                } else {
                    clearInterval(peerReconnectInterval);
                    peerReconnectInterval = null;
                    startReconnect();
                }
            }, 5000);
        }
    }
}

create_new_peer();