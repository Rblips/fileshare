// document
//     .getElementById("scan_btn")
//     .addEventListener("click", function () {
//         const joining_screen = document.querySelector('.joining_screen');
//         joining_screen.classList.remove('active_screen');
//         document.getElementById("reader").style.display = "block";
//         function onScanSuccess(decodedText, decodedResult) {
//             html5QrcodeScanner
//                 .clear()
//                 .then((ignore) => { })
//                 .catch((err) => { });
//             document.getElementById("reader").style.display = "none";
//             conn = peer.connect(decodedText);

//             conn.on("open", function () {
//                 f_peer_id = decodedText;
//                 open_share_screen(f_peer_id);
//                 conn_data();
//             });
//             conn.on('close', function () {
//                 // check_online_or_offline();
//                 console.log('Connection closed.');
//             });
//         }

//         function onScanFailure(error) {
//             console.warn(`Code scan error = ${error}`);
//         }

//         let html5QrcodeScanner = new Html5QrcodeScanner(
//             "reader",
//             { fps: 10, qrbox: { width: 250, height: 250 } },
//             /* verbose= */ false
//         );
//         html5QrcodeScanner.render(onScanSuccess, onScanFailure);
//     });


const scannerStopButton = document.getElementById('scannerStopButton');
const video = document.getElementById('video');
const modal = document.getElementById('modal');

let scanning = false;
let stream = null;

scannerStopButton.addEventListener('click', () => {
    stopCamera();
    closeModal();
});

function startCamera() {
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } }).then((mediaStream) => {
        stream = mediaStream;
        video.srcObject = stream;
        video.play();
        scanning = true;
        scanQRCode();
    }).catch(err => {
        console.error("Error accessing camera: ", err);
        modal.style.display = "none";
    });
}

function stopCamera() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        video.srcObject = null;
    }
    scanning = false;
}

function closeModal() {
    stopCamera();
    modal.style.display = "none";
}

function scanQRCode() {
    if (scanning) {
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
            const canvasElement = document.createElement('canvas');
            const canvas = canvasElement.getContext('2d');
            canvasElement.width = video.videoWidth;
            canvasElement.height = video.videoHeight;
            canvas.drawImage(video, 0, 0, canvasElement.width, canvasElement.height);
            const imageData = canvas.getImageData(0, 0, canvasElement.width, canvasElement.height);
            const code = jsQR(imageData.data, imageData.width, imageData.height);

            if (code) {
                stopCamera();
                // // Redirect to the scanned URL
                // window.location.href = code.data;
                // Create a URL object
                const urlObj = new URL(code.data);

                // Extract specific query parameters
                const extracted_peer_id_from_url = urlObj.searchParams.get("peer_id");
                // conn = peer.connect(extracted_peer_id_from_url);

                // conn.on("open", function () {
                //     f_peer_id = extracted_peer_id_from_url;
                //     open_share_screen(f_peer_id);
                //     conn_data();
                // });
                connectToPeer(extracted_peer_id_from_url);
                closeModal();
            } else {
                // resultElement.textContent = "No QR Code detected.";
            }
        }
        requestAnimationFrame(scanQRCode);
    }
}

// Close the modal if clicked outside the content
// window.addEventListener('click', (event) => {
//     if (event.target == modal) {
//         closeModal();
//     }
// });


document.getElementById("scan_btn").addEventListener("click", function () {
    modal.style.display = "block";
    startCamera();
});