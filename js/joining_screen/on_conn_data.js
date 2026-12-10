function conn_data() {
  conn.on("data", function (data) {
    if (data.emit_no == "s2") {
      downloadArray.push(data.chache);
      var downloaded_size = downloadArray.length;
      downloaded_size = downloaded_size * chache;
      document.getElementById(file_uid).innerHTML =
        Math.trunc((downloaded_size / file_size) * 100) + "%";
      conn.send({
        emit_no: "r1",
      });
    } else {
      if (data.emit_no == "r1") {
        readNext();
      } else {
        if (data.emit_no == 0) {
          var html1 = `<div class="other_msg"><pre><code>${data.msg}</code></pre><p style="color: green;"></p></div>`;
          var message_box = document.querySelector(".message_box");
          message_box.innerHTML = message_box.innerHTML + html1;
          message_box.scrollTop = message_box.scrollHeight;
        } else {
          if (data.emit_no == "s1") {
            document.getElementById("myFileInput").disabled = true;
            downloadArray = [];
            file_size = data.file_size;
            file_name = data.file_name;
            file_uid = data.uid;
            var html1 = `<div class="other_msg"><pre><code>${file_name}</code></pre><p style="color: green;" id="${file_uid}"></p></div>`;
            var message_box = document.querySelector(".message_box");
            message_box.innerHTML = message_box.innerHTML + html1;
            message_box.scrollTop = message_box.scrollHeight;
            conn.send({
              emit_no: "r1",
            });
          }

          if (data.emit_no == "s3") {
            document.getElementById(file_uid).innerHTML = "100%";
            download(new Blob(downloadArray), data.filename);
            document.getElementById(file_uid).innerHTML = "Downloaded";
            document.getElementById("myFileInput").disabled = false;
          }
        }
      }
    }
  });
}