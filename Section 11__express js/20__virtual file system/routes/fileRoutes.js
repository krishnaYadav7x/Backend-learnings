import express from "express";
import filesData from "../filesDB.json" with { type: "json" };
import directoriesData from "../directoriesDB.json" with { type: "json" };
import { createWriteStream } from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { rm, writeFile } from "node:fs/promises";

const router = express.Router();

router.get("{/:id}", (req, res) => {
  const { id } = req.params;

  const fileData = filesData.find((file) => file.id === id);
  if (!fileData)
    return res.status(404).json({ message: "File not found" });
  const extension = path.extname(fileData.filename);
  console.log(req.query.action)
  if(req.query.action==='download'){
    res.setHeader(
      "Content-Disposition",
      `attachment;filename = ${fileData.filename} `,
    );
  }
  res.sendFile(`${process.cwd()}/storage/${id}${extension}`);
});

router.post("{/:filename}", async (req, res) => {
  const filename = req.params.filename || "Untitled";
  const parentDirId = req.headers.parentdirid || directoriesData[0].id;

  const dirData = directoriesData.find((dir) => dir.id === Number(parentDirId));

  if (!dirData) {
    return res.status(404).json({ message: "Directory not exist" });
  }
  const id = crypto.randomUUID();
  const extension = path.extname(filename);
  const fileData = { id, parentDirId, filename, extension };

  const writeStream = createWriteStream(`./storage/${id}${extension}`);
  try {
    await pipeline(req, writeStream);
    dirData.files.push(id);
    filesData.push(fileData);
    await writeFile("./filesDB.json", JSON.stringify(filesData));
    await writeFile("./directoriesDB.json", JSON.stringify(directoriesData));
    return res.status(201).json({ message: "File uploaded successfully" });
  } catch (err) {
    return res.status(500).json({ message: "File not upload" });
  }
});

router.delete("{/:id}", async (req, res) => {
  const id = req.params.id;
  const parentDirId = req.headers.parentdirid || directoriesData[0].id;
  const parentDirData = directoriesData.find(
    (dir) => dir.id === Number(parentDirId),
  );
  const fileData = filesData.find((file) => file.id === id);

  try {
    await rm(`./storage/${fileData.id}${fileData.extension}`);
  } catch (err) {
    console.log(err);
  }
  const filteredFile = filesData.filter((file) => file.id !== id);
  parentDirData.files = parentDirData.files.filter((fileId) => fileId !== id);
  await writeFile("./filesDB.json", JSON.stringify(filteredFile));
  await writeFile("./directoriesDB.json", JSON.stringify(directoriesData));
  res.json({ message: "Delete route" });
});

router.patch("{/:id}", async (req, res) => {
  const { id } = req.params;

  const fileData = filesData.find((file) => file.id === id);
  fileData.filename = req.body.newName;
  try {
    await writeFile("./filesDB.json", JSON.stringify(filesData));
    return res.status(200).json({ message: "Renamed successfully" });
  } catch (err) {
    console.log(err);
  }
});

export default router