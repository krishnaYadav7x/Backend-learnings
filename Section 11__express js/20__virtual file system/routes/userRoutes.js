import express from "express";

import usersData from "../usersDB.json" with { type: "json" };
import directoriesData from "../directoriesDB.json" with { type: "json" };

import { writeFile } from "node:fs/promises";

const router = express.Router();

router.post("/register", async (req, res, next) => {
  const { name, email, password } = req.body;
  const isUserExist = usersData.some((data) => data.email === email);
  if (isUserExist)
    return res.status(409).json({
      error: "User already exist",
      message: "A user with this email already exist",
    });
  const userId = crypto.randomUUID();
  const dirId = crypto.randomUUID();
  directoriesData.push({
    id: dirId,
    name: `root-${email}`,
    userId,
    parentDirId: null,
    files: [],
    directories: [],
  });

  usersData.push({
    id: userId,
    name,
    email,
    password,
    rootDirId: dirId,
  });

  try {
    await writeFile("./directoriesDB.json", JSON.stringify(directoriesData));
    await writeFile("./usersDB.json", JSON.stringify(usersData));
    return res.status(200).json({ message: "User registered" });
  } catch (err) {
    console.log(err);
  }
});

router.post("/login", async (req, res, next) => {
  const { email, password } = req.body;
  const user = usersData.find((user) => user.email === email);
  if (!user || user.password !== password)
    return res.status(404).json({ error: "Invalid credential" });

  res.cookie("uid", user.id,{
    httpOnly:true,
    maxAge:60*1000*60*24*7
  });
  res.status(200).json({message:"Logged in"})
});

export default router;
