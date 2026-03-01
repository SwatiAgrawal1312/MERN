import e from "express";

import { collectionName, connection } from "./dbconfig.js";
import cors from "cors";
import { ObjectId } from "mongodb";
const app = e();
app.use(e.json());
app.use(cors());
app.post("/add-task", async (req, res) => {
  const db = await connection();
  const collection = await db.collection(collectionName);
  const result = await collection.insertOne(req.body);
  if (result) {
    res.send({
      success: true,
      message: "new task added",
      result,
    });
  } else {
    res.send({
      success: false,
      message: "task not added",
      result,
    });
  }
});
app.get("/tasks", async (req, res) => {
  const db = await connection();
  const collection = await db.collection(collectionName);
  const result = await collection.find().toArray();
  if (result) {
    res.send({
      success: true,
      message: "task list fetched",
      result,
    });
  } else {
    res.send({
      success: false,
      message: "error try after sometime",
    });
  }
});
app.put("/update-task", async (req, res) => {
  try{
  const db = await connection();
  const collection = await db.collection(collectionName);
  
  const {_id,...fields}=req.body;
  const update={$set:fields}
  console.log(fields)
  

  const result = await collection.updateOne({_id:new ObjectId(_id)},update);
  if (result.modifiedCount>0) {
    res.send({
      success: true,
      message: "task data updated",
      result,
    });
  } else {
    res.send({
      success: false,
      message: "error try after sometime",
    });
  }
}
catch(err){
  console.log(err);
  res.send({success:false})
}
});

app.get("/task/:id", async (req, res) => {
  const db = await connection();
  const collection = await db.collection(collectionName);
  const id=req.params.id
  const result = await collection.findOne({_id:new ObjectId(id)});
  if (result) {
    res.send({
      success: true,
      message: "task fetched",
      result,
    });
  } else {
    res.send({
      success: false,
      message: "error try after sometime",
    });
  }
});
app.delete("/delete/:id", async (req, res) => {
  const db = await connection();
  const id=req.params.id
  const collection = await db.collection(collectionName);
  const result = await collection.deleteOne({_id :new ObjectId(id)});
  if (result) {
    res.send({
      success: true,
      message: "task deleted",
      result,
    });
  } else {
    res.send({
      success: false,
      message: "error try after sometime",
    });
  }
})

const port = 3200;
app.listen(port);
