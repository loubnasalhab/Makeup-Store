// مابدو api
// 1.   القائمة الجانبية ثابتة
// 2.  عرض الصفحات المتغيرة (Dashboard أو ..)
import { Box } from "@mui/material";
import Sidebar from "../../components/Sidebar";

import { Outlet } from "react-router-dom";

const UserLayout = () => {
  
  const userMenu = [
    {
      text: "Dashboard",
      path: "/userlayout/userDashboard",
   
    },
  ];


  return (
    <Box
      sx={{
        display: "flex",
        backgroundColor: "background.default",
        minHeight: "100vh",
      }}
    >
      {/* =======================================================================================
      1.   القائمة الجانبية ثابتة
      =======================================================================================  */}
      <Sidebar userRole={"adminLabel"} menuItems={userMenu} />

      {/* =======================================================================================
      2.  عرض الصفحات المتغيرة (Dashboard أو Verification)
      =======================================================================================  */}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 5 },
          pt: 8,
          width: { sm: `calc(100% - 260px)` }, // افترضنا أن عرض الـ Sidebar هو 240px
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default UserLayout;
