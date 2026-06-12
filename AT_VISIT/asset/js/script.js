const layanan = [

{
nama:"Jadwal Kunjungan",
url:"pages/jadwal.html"
},

{
nama:"Lokasi",
url:"pages/lokasi.html"
},

{
nama:"Aturan Barang",
url:"pages/aturan.html"
},

{
nama:"Video Call",
url:"pages/videocall.html"
},

{
nama:"Informasi",
url:"pages/informasi.html"
},

{
nama:"Registrasi",
url:"pages/registrasi.html"
},

{
nama:"Kontak",
url:"pages/kontak.html"
}

];

function searchMenu(){

let input =
document.getElementById("searchInput")
.value.toLowerCase();

let result =
document.getElementById("suggestions");

result.innerHTML="";

if(input.length===0){
return;
}

layanan.forEach(item=>{

if(item.nama.toLowerCase()
.includes(input)){

result.innerHTML +=
`
<div class="suggestion"
onclick="location.href='${item.url}'">
${item.nama}
</div>
`;

}

});

}