import jwt from "jsonwebtoken";
// دالة التحقق من الادمن
export const verifyAdmin = (req, res, next) => {
    //  البحث عن التوكن في ترويسة الطلب 
 const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }



   const token = authHeader.split(" ")[1];




 try {




    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only!" });
    }


    req.user = decoded;
    next(); // السماح بالمرور إذا كان أدمن
  





} catch (error) {
    res.status(401).json({ message: "Invalid token." });
  }


}

// دالة التحقق من المستخدم
export const verifyUser = (req, res, next) => {

 const authHeader = req.headers.authorization;

if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Please login first to add a review." });
  }


  const token = authHeader.split(" ")[1];







 try {



    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;


    next();




  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token." });}};










