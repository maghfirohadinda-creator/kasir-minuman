let total = 0;

function tambah() {
    const nama = document.getElementById("nama").value;
    const harga = parseInt(document.getElementById("harga").value);
    const jumlah = parseInt(document.getElementById("jumlah").value);

    if (nama === "" || isNaN(harga) || isNaN(jumlah)) {
        alert("Isi semua data dulu ya!");
        return;
    }

    const subtotal = harga * jumlah;
    total += subtotal;

    const tabel = document.getElementById("data");
    const row = tabel.insertRow();

    row.insertCell(0).innerText = nama;
    row.insertCell(1).innerText = harga;
    row.insertCell(2).innerText = jumlah;
    row.insertCell(3).innerText = subtotal;

    document.getElementById("total").innerText = total;

    document.getElementById("nama").value = "";
    document.getElementById("harga").value = "";
    document.getElementById("jumlah").value = "";
}
