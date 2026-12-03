import express from "express";
import cookieParser from "cookie-parser";
import directoriesData from "../directoriesDB.json" with { type: "json" };
import filesData from "../filesDB.json" with { type: "json" };
import usersData from "../usersDB.json" with { type: "json" };
import { rm, writeFile } from "node:fs/promises";
const router = express.Router();

router.get("{/:id}",(req, res) => {

  const id = req.params.id || directoriesData[0].id;
  const dirData = directoriesData.find((dir) => dir.id ===id);

  const files = dirData.files.map((fileId) => {
    return filesData.find((file) => file.id === fileId);
  });
  const directories = dirData.directories.map((dirId) => {
    return directoriesData.find((dir) => dir.id === dirId);
  });

  res.status(200).json({ ...dirData, files, directories });
});

router.post("{/:parentDirId}", async (req, res) => {
  const parentDirId = req.params.parentDirId || directoriesData[0].id;
  const parentDirData = directoriesData.find(
    (dir) => dir.id === (parentDirId),
  );
  const name = req.headers.dirname || "New folder";
  const id = crypto.randomUUID();
  const dirData = { id, parentDirId, name, files: [], directories: [] };
  parentDirData.directories.push(id);
  directoriesData.push(dirData);
  try {
    await writeFile("./directoriesDB.json", JSON.stringify(directoriesData));
    return res.status(201).json({ message: "Directory created successfully" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Directory not created" });
  }
});

router.patch('{/:id}',async(req,res)=>{
  const {id} = req.params
  console.log(id)
  const dirData = directoriesData.find((dir)=>dir.id===(id))
  const {newName} = req.body
  console.log(dirData)
  dirData.name = newName
  try{
    await writeFile('./directoriesDB.json',JSON.stringify(directoriesData))
    res.status(200).json({message:"Renamed successfully"})
  }catch(err){
    res.status(500).json({message:"Renamed failed"})
  }
  
})

export default router;
