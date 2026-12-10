// Initialize variables
let peer = null;
let conn = null;
var isPeerOpen = false;
let otherConnect = 0; // Variable to track connection status
const maxReconnectAttempts = 10; // Maximum number of reconnection attempts
let reconnectAttempts = 0; // Counter for reconnection attempts
const reconnectDelay = 7000; // 5 seconds delay
let runningReconnection = false;
var mylastPeerId = "";
var f_peer_id = "";

// Remove old peer listeners
function off_peer_listener() {
    if (peer) {
        peer.off('open');
        peer.off('connection');
        peer.off('disconnected');
        peer.off('close');
    }
}

// Remove old connection listeners
function off_conn_listener() {
    if (conn) {
        conn.off('disconnected');
        conn.off('error');
        conn.off('open');
        conn.off('close');
        conn.off('data');
    }
}

// Handle peer open event and create QR code
function on_peer_open() {
    off_peer_listener();
    peer.on('open', (id) => {
        mylastPeerId = id;
        isPeerOpen = true;
        console.log("Connected to Signaling Server ID: " + id);
        document.getElementById("qrcode").innerHTML = "";
        var link1 = "https://share.free.nf/index.html?peer_id=" + id;
        var qrcode = new QRCode("qrcode", {
            text: link1,
            width: 150,
            height: 150,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H,
        });
        console.log(link1);

        var my_peer_id_p = document.querySelector("#my_peer_id_p");
        my_peer_id_p.innerHTML = id;
        toggle_loader("close");
    });

    peer.on('connection', (connection) => {
        console.log('Connected with peer:', connection.peer);
        conn = connection;
        otherConnect = 1; // Update connection status
        f_peer_id = conn.peer;
        open_share_screen(f_peer_id);
        on_connection(conn.peer); // Attach connection listeners
    });

    peer.on('disconnected', handlePeerDisconnection);
    peer.on('close', handlePeerDisconnection);
    peer.on('error', handlePeerError);
}

// Function to create a new peer
function createPeer() {
    peer = new Peer();
    on_peer_open();
}

// Handle peer disconnection
function handlePeerDisconnection() {
    console.log('Peer disconnected');
    isPeerOpen = false;
    if (!runningReconnection) {
        runningReconnection = true;
        reconnectToPeerServer();
    }
}

// Handle peer errors
function handlePeerError(err) {
    console.log("Peer error");
    if (!runningReconnection) {
        runningReconnection = true;
        reconnectToPeerServer();
    }
}

// Handle connection close event
function handleConnectionClose() {
    console.log("Peer connection closed");
    if (!runningReconnection) {
        runningReconnection = true;
        reconnectToPeerServer();
    }
}

// Reconnect to the peer server
function reconnectToPeerServer() {
    if (!peer || peer.disconnected || !peer.open) {
        console.log('Attempting to reconnect to the peer server...');
        peer.reconnect(); // Reconnect to the signaling server

        // Retry reconnecting to the peer server
        setTimeout(() => {
            if (!peer || peer.disconnected) {
                reconnectAttempts++;
                if (reconnectAttempts <= maxReconnectAttempts) {
                    change_status("3","Reconnecting "+reconnectAttempts+"/"+maxReconnectAttempts);
                    reconnectToPeerServer();
                } else {
                    console.log('Max reconnect attempts reached. Creating a new peer...');
                    createPeer(); // Create a new peer instance
                    reconnectAttempts = 0;
                    reconnectToPreviousPeer();
                }
            } else {
                reconnectAttempts = 0; // Reset counter on successful reconnection
                on_peer_open(); // Re-setup peer listeners
                reconnectToPreviousPeer(); // Attempt to reconnect to the previous peer
            }
        }, reconnectDelay);
    } else {
        reconnectAttempts = 0;
        reconnectToPreviousPeer();
    }
}

// Reconnect to the previous peer
function reconnectToPreviousPeer() {
    if (conn) {
        console.log('Attempting to reconnect to previous peer...');
        let attempts = 0;

        const tryReconnect = () => {
            if (conn.open) {
                // Re-attach all event listeners here
                on_connection(conn.peer);
                change_status("2","NULL");
                console.log('Successfully reconnected to previous peer.');
                runningReconnection = false;
                if(file1 != null) {
                    readNext();
                }
            } else if (attempts <= maxReconnectAttempts) {
                attempts++;
                change_status("3","Reconnecting "+attempts+"/"+maxReconnectAttempts);
                console.log(`Reconnect attempt ${attempts}`);
                conn = peer.connect(conn.peer); // Reconnect to the previous peer
                on_connection(conn.peer); // Reattach listeners during the connection
                setTimeout(tryReconnect, reconnectDelay);
            } else {
                console.log('Max reconnect attempts to previous peer reached.');
                runningReconnection = false;
            }
        };

        tryReconnect(); // Start the reconnection attempts
    } else {
        runningReconnection = false;
    }
}

// Attach connection listeners
function on_connection(other_peer_id) {
    off_conn_listener(); // Clear previous listeners

    conn.on('open', function () {
        f_peer_id = other_peer_id;
        open_share_screen(other_peer_id); // Call your screen-sharing function
    });

    // Re-enable data listener to receive messages
    // conn.on('data', (data) => {
    //     console.log('Received data:', data);
    //     // Handle incoming data here
    // });

    conn_data();

    conn.on('error', (err) => {
        console.error('Connection error:', err);
        handleConnectionClose(); // Handle reconnection on error
    });

    conn.on('close', handleConnectionClose);
}

// Function to connect to a peer
function connectToPeer(other_peer_id) {
    if (conn && conn.open) {
        console.log('Connection is already open with peer:', conn.peer);
        return;
    } else {
        conn = peer.connect(other_peer_id);
        on_connection(other_peer_id); // Attach connection listeners
    }
}

// Create the initial peer
createPeer();
