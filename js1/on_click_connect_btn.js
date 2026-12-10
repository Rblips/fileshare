document
    .getElementById("connect_btn")
    .addEventListener("click", function () {
        var f_peer_id_inp = document.getElementById("f_peer_id_inp").value;
        var my_peer_id_p = document.getElementById("my_peer_id_p").innerHTML;
        var my_short_id_p = document.getElementById("my_short_id_p").innerHTML;
        if(f_peer_id_inp != my_peer_id_p && f_peer_id_inp != my_short_id_p){
            if (f_peer_id_inp.length == 6) {
                $.ajax({
                    type: "POST",
                    url: "connect.php",
                    data: { f_short_id: f_peer_id_inp },
                    success: function (data) {
                        // conn = peer.connect(data);

                        // conn.on("open", function () {
                        //     f_peer_id = f_peer_id_inp;
                        //     f_peer_id_inp = "";
                        //     open_share_screen(f_peer_id);
                        //     conn_data();
                        // });

                        connectToPeer(data);
                    },
                });
            } else {
                if (f_peer_id_inp == "") {
                    alert("Please enter other's device id");
                } else {
                    // conn = peer.connect(f_peer_id_inp);

                    // conn.on("open", function () {
                    //     f_peer_id = f_peer_id_inp;
                    //     f_peer_id_inp = "";
                    //     open_share_screen(f_peer_id);
                    //     conn_data();
                    // });

                    connectToPeer(f_peer_id_inp);
                }
            }
        }else{
            $.notify("You cannot enter your own ID", "warning");
        }
    });