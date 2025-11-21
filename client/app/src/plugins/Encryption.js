import CryptoJS from "crypto-js";

export function Encryption(data) {
    var ciphertext = CryptoJS.AES.encrypt(
        JSON.stringify(data),
        "portal"
       // process.env.VUE_APP_SECRET_KEY 
    ).toString();

    return ciphertext
}

export function Decryption(data) {
    var bytes = CryptoJS.AES.decrypt(
        data,
        "portal"//process.env.VUE_APP_SECRET_KEY
    );
    var originalText = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
    return originalText
}