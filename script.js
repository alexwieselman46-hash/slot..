document.getElementById("copyBTC").addEventListener("click", function () {
    const btcField = document.getElementById("btcAddress");
    btcField.select();
    btcField.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(btcField.value);
    alert("Bitcoin address copied ✔");
});

