import {MongoClient} from "mongodb";
const url="mongodb+srv://swatiagrawal1312_db_user:Minkiagrawal1312@cluster0.cebifd3.mongodb.net/"
const dbName="node-project"
export const collectionName="todo";
const client=new MongoClient(url)
export const connection=async()=>{
    const connect=await client.connect();
    return await connect.db(dbName)
}