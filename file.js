const fIcon= document.getElementById('ficon')
$("#fileUpload").change((e)=>{
    var fileUpload=e.target.files
    if (fileUpload[0]== undefined) {
        console.log(fileUpload.length+"sem midia")
    $("#fileName").html("File: <blue>sem ficheiro selecionado</blue>")
    }else if(fileUpload.length>0){
console.log("arquivo encontrado");
$("#fileName").html("File: <b>"+(fileUpload[0].name).slice(0,43)+"...</b>")
var ext= (fileUpload[0].name).split(".")
var fileEx= ext[(ext.length)-1];
if(fileEx=="mp4" || fileEx=="png" || fileEx=="jpg" ||fileEx=="jpeg" || fileEx=="gif"){
    console.log(fileEx)
}else{
//   alert()
console.log("error")
}
fIcon.className="file outline icon "
//window.prompt('ola')
    }
})



$(".videoView").click((e)=>{
$(e.target).hide()
})

function aaa(){
  $(".videoView").fadeIn()
  $(".videoView").html('<video class="div" src="http://192.168.43.1:8080/crud/chat%20/herk/i/vid.mp4" controls="" height="" width="" id="vdLoad" preload="auto" onload="ll()" autoplay="auto"></video>')
ll()
}
$(".videoView").change(()=>{
    alert(77)
})


function ll(){
console.log(document.getElementById('vdLoad').load())
console.log("xxxx")
}