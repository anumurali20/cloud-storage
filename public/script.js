function uploadFile(){

const file=document.getElementById("fileInput").files[0]

const formData=new FormData()

formData.append("file",file)

fetch("http://localhost:3000/upload",{

method:"POST",
body:formData

})

.then(res=>res.json())

.then(data=>{

document.getElementById("message").innerText=data.message

const container=document.getElementById("fileContainer")

container.innerHTML=`

<a href="${data.fileUrl}" target="_blank">View File</a>
<br>
<a href="${data.fileUrl}" download>Download File</a>

`

})

}