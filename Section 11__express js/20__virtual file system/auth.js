import usersData from "./usersDB.json" with { type: "json" };

function checkAuth(req,res,next) {
  const { uid } = req.cookies;

  const user = usersData.find((userData) => userData.id === uid);

  if (!uid || !user) return res.status(401).json({ error: "Not logged in" });

  next()
}
export default checkAuth