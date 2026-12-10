var downloadArray = [];
var uids = [];
var uid = null;
var file_uid = null;
var file_size = null;
let arrayBuffer = null;
var file1 = null;
var offset = 0;
let chache = 1000000; // 512KB
var reader = "";
var i1 = 0;

function readInChunks(file) {
    file1 = file;
    document.getElementById("myFileInput").disabled = true;
    console.log(file.size);
    offset = 0;
    file_size = file.size;
    uid = Math.floor(Math.random() * 999999);
    while (uids.includes(uid)) {
        uid = Math.floor(Math.random() * 999999);
    }
    reader = new FileReader();

    reader.onload = function (event) {
        if (offset < file_size) {
            arrayBuffer = new Uint8Array(reader.result);
            document.getElementById(uid).innerHTML = Math.trunc(((file_size - (file_size - offset)) / file_size) * 100) + "%";
            offset += chache;
            conn.send({
                emit_no: "s2",
                chache: arrayBuffer,
            });
            // console.log(arrayBuffer);
        } else {
            document.getElementById(uid).innerHTML = "UPLOADED";
            conn.send({
                filename: file.name,
                filetype: file.type,
                emit_no: "s3",
            });
            i1++;
            if (i1 < numOfSelectedFiles) {
                readNext1 = readInChunks(files.target.files[i1]);
            } else {
                document.getElementById("myFileInput").disabled = false;
            }
        }
    };
    var html1 = `<div class="my_msg"><pre><code>${file.name}</code></pre><p style="color: green;" id="${uid}"></p></div>`;
    var message_box = document.querySelector(".message_box");
    message_box.innerHTML = message_box.innerHTML + html1;
    message_box.scrollTop = message_box.scrollHeight;
    uids.push(uid);
    document.getElementById("myFileInput").disabled = true;
    conn.send({
        emit_no: "s1",
        file_size: file_size,
        file_name: file.name,
        uid: uid,
    });
}

function readNext() {
    let slice = file1.slice(offset, offset + chache);
    reader.readAsArrayBuffer(slice);
}

let input = document.getElementById('myFileInput');
var selectedFiles = "";
var numOfSelectedFiles = 0;
var files = "";
var readNext1 = "";
input.addEventListener('click', function (e) {
    input.value = "";
});
input.addEventListener('change', function (e) {
    i1 = 0;
    selectedFiles = input.files;
    numOfSelectedFiles = selectedFiles.length;
    files = e;
    if (numOfSelectedFiles === 0) {
        alert("Please select at least one file to upload.");
    } else {
        readNext1 = readInChunks(files.target.files[i1]);
    }
}, false);

document
    .getElementById("send_btn")
    .addEventListener("click", function () {
        var msg_inp = document.querySelector("#msg_inp");
        if (msg_inp.value != "") {
            if (conn && conn.open) {
                conn.send({
                    emit_no: 0,
                    msg: msg_inp.value,
                });
                var html1 = `<div class="my_msg"><pre><code>${msg_inp.value}</code></pre><p style="color: green;"></p></div>`;
                var message_box = document.querySelector(".message_box");
                message_box.innerHTML = message_box.innerHTML + html1;
                message_box.scrollTop = message_box.scrollHeight;
                msg_inp.value = "";
            }
        }
    });
