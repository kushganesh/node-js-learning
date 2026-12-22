const fs = require("fs");

function fileUpload(file, provider, callback) {
    fs.writeFile(file, `file name is ${file}`, (err) => {
        if (err) {
            callback(provider, "File upload Failed");
            return;
        }
        callback(provider, "File uploaded successfully");
    });
}

function sendMsg(provider, msg) {
    switch (provider) {
        case "EMAIL":
            sendEmail(msg);
            break;
        case "WhatsApp":
            sendWhatsAppMsg(msg);
            break;
        case "Telegram":
            sendTelegramMsg(msg);
            break;
        default:
            sendEmail(msg);
    }
}

function sendEmail(msg) {
    console.log(" Email send:", msg);
}

function sendWhatsAppMsg(msg) {
    console.log(" WhatsApp send:", msg);
}

function sendTelegramMsg(msg) {
    console.log("Telegram send:", msg);
}


const files = ['file.pdf'];

  for(let i=1;i<5;i++){
    files[i]=`file${i}.pdf`
  }

files.forEach((file) => {
    fileUpload(file, "EMAIL", sendMsg);
});