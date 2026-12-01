$(document).ready(function () {



    // Display Speak Message
<<<<<<< HEAD
    eel.expose(DisplayMessage)
=======
    eel.expose(DisplayMessage);
>>>>>>> 433830a (Automated Teamwork Commit (Docs & Sync))
    function DisplayMessage(message) {

        $(".siri-message li:first").text(message);
        $('.siri-message').textillate('start');

    }

    // Display hood
<<<<<<< HEAD
    eel.expose(ShowHood)
=======
    eel.expose(ShowHood);
>>>>>>> 433830a (Automated Teamwork Commit (Docs & Sync))
    function ShowHood() {
        $("#Oval").attr("hidden", false);
        $("#SiriWave").attr("hidden", true);
    }

<<<<<<< HEAD
    eel.expose(senderText)
=======
    eel.expose(senderText);
>>>>>>> 433830a (Automated Teamwork Commit (Docs & Sync))
    function senderText(message) {
        var chatBox = document.getElementById("chat-canvas-body");
        if (message.trim() !== "") {
            chatBox.innerHTML += `<div class="row justify-content-end mb-4">
            <div class = "width-size">
            <div class="sender_message">${message}</div>
<<<<<<< HEAD
        </div>`;

=======
        </div>`; 
    
>>>>>>> 433830a (Automated Teamwork Commit (Docs & Sync))
            // Scroll to the bottom of the chat box
            chatBox.scrollTop = chatBox.scrollHeight;
        }
    }

<<<<<<< HEAD
    eel.expose(receiverText)
=======
    eel.expose(receiverText);
>>>>>>> 433830a (Automated Teamwork Commit (Docs & Sync))
    function receiverText(message) {

        var chatBox = document.getElementById("chat-canvas-body");
        if (message.trim() !== "") {
            chatBox.innerHTML += `<div class="row justify-content-start mb-4">
            <div class = "width-size">
            <div class="receiver_message">${message}</div>
            </div>
<<<<<<< HEAD
        </div>`;

            // Scroll to the bottom of the chat box
            chatBox.scrollTop = chatBox.scrollHeight;
        }

=======
        </div>`; 
    
            // Scroll to the bottom of the chat box
            chatBox.scrollTop = chatBox.scrollHeight;
        }
        
>>>>>>> 433830a (Automated Teamwork Commit (Docs & Sync))
    }


});