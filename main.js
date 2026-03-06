let listData = JSON.parse(localStorage.getItem("listData")) || [];
let editIndex = null;

const inputName = document.getElementById("inputName");
const inputKelas = document.getElementById("inputKelas");
const inputNilai = document.getElementById("inputNilai");
const btnAdd = document.getElementById("btnAdd");
const tableBody = document.getElementById("tableBody");

const inpUsername = document.getElementById('username');
let username = prompt("Masukkan username: ")
inpUsername.innerHTML = `Selamat datang: ${username}` 

function saveToLocalStorage() {
    localStorage.setItem("listData", JSON.stringify(listData));
}

btnAdd.addEventListener("click", () => {
    const name = inputName.value;
    const kelas = inputKelas.value;
    const nilai = parseFloat(inputNilai.value);

    if (!name || !kelas || isNaN(nilai)) {
        alert("Mohon isi semua kolom dengan benar!");
        return;
    }

    const dataBaru = { name, kelas, nilai };

    if (editIndex !== null) {
        listData[editIndex] = dataBaru;
        editIndex = null;
    } else {
        listData.push(dataBaru);
    }

    inputName.value = "";
    inputKelas.value = "";
    inputNilai.value = "";

    saveToLocalStorage();
    renderTable();
});

function getGrade(nilai) {
    if (nilai >= 90) return { grade: "A", status: "Lulus", color: "success" };
    if (nilai >= 80) return { grade: "B", status: "Lulus", color: "primary" };
    if (nilai >= 75) return { grade: "C", status: "Lulus", color: "info" };
    return { grade: "D", status: "Tidak Lulus", color: "danger" };
}

function renderTable() {
    tableBody.innerHTML = "";
    listData.forEach((item, index) => {
        const result = getGrade(item.nilai);

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.name}</td>
            <td>${item.kelas}</td>
            <td>${item.nilai}</td>
            <td><span class="badge bg-${result.color}">${result.status}</span></td>
            <td><strong>${result.grade}</strong></td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editItem(${index})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteItem(${index})">Hapus</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

window.editItem = (index) => {
    inputName.value = listData[index].name;
    inputKelas.value = listData[index].kelas;
    inputNilai.value = listData[index].nilai;
    editIndex = index;
    if (confirm("Yakin ingin merubah data?")) {
        btnAdd.innerText = "Simpan Perubahan";
    }
};

window.deleteItem = (index) => {
    if (confirm("Hapus data ini?")) {
        listData.splice(index, 1);
        saveToLocalStorage();
        renderTable()
    }
};

window.resetList = () => {
    if (confirm("Hapus semua data?")) {
        listData = [];
        saveToLocalStorage();
        renderTable()
    }
};

renderTable()