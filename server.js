const express = require("express");
const multer = require("multer");
const AWS = require("aws-sdk");
const cors = require("cors");
const fs = require("fs");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const upload = multer({ dest: "uploads/" });

AWS.config.update({
  accessKeyId: "AKIAUSXQ35HOV6ETSMYK",
  secretAccessKey: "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",
  region: "ap-south-1"
});

const s3 = new AWS.S3();
const bucketName = "buckettwo-315111500253-ap-south-1-an";

const USER = {
  username: "admin",
  password: "1234"
};

app.post("/login", (req,res)=>{

const {username,password} = req.body;

if(username===USER.username && password===USER.password){

res.json({success:true})

}else{

res.json({success:false})

}

});


app.post("/upload", upload.single("file"), (req,res)=>{

const fileContent = fs.readFileSync(req.file.path);

const params = {

Bucket: bucketName,
Key: req.file.originalname,
Body: fileContent,

};

s3.upload(params,(err,data)=>{

if(err){
console.log(err)
return res.status(500).send("Upload Failed")
}

fs.unlinkSync(req.file.path)

res.json({

message:"Upload Successful",
fileUrl:data.Location

})

})

})

app.listen(3000,()=>{

console.log("Server running on port 3000")

})