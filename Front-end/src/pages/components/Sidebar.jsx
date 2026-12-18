// 1.   الجزء العلوي: البروفايل
// 2.  الروابط الوسطى
// 3.  الجزء السفلي: الإعدادات والخروج
import { useState } from "react";
import {
  styled,
  Box,
  Avatar,
  Typography,
  Divider,
  List,
  ListItemText,
  ListItemIcon,
  Paper,
  ListItemButton,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
// import { useTranslation } from 'react-i18next';

import ConfirmLogoutModal from "./ConfirmLogoutModal";
// import SettingsModal from "./SettingsModal";

// --- Styled Components ---
const SidebarContainer = styled(Paper)(({ theme }) => ({
  width: "240px",
  minWidth: "220px",
  height: "calc(100vh - 40px)",
  position: "sticky",
  top: "20px",
  margin: "20px",
  borderRadius: "24px",
  display: "flex",
  flexDirection: "column",
  padding: theme.spacing(3, 1),
  backgroundColor: theme.palette.sidebar?.bg || theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
}));



const NavItem = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  borderRadius: "12px",
  marginBottom: "8px",
  marginRight: "8px",
  marginLeft: "8px",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",

  backgroundColor: active
    ? theme.palette.sidebar?.itemActiveBg || theme.palette.primary.light
    : "transparent",

  color: active
    ? theme.palette.sidebar?.itemActiveText || theme.palette.primary.main
    : theme.palette.text.secondary,

  "& .MuiListItemIcon-root": {
    color: active
      ? theme.palette.sidebar?.itemActiveText || theme.palette.primary.main
      : theme.palette.text.secondary,
    minWidth: "40px",
  },


    "&:hover": {
    backgroundColor: active
      ? theme.palette.sidebar?.itemActiveBg || theme.palette.primary.light
      : theme.palette.sidebar?.itemHoverBg || "#FDF0F3",
  },
  "& .MuiListItemText-primary": {
    fontWeight: active ? 700 : 500,
    fontSize: "0.95rem",
  },
}));





const Sidebar = ({ userRole, userAvatar, menuItems }) => {
  const location = useLocation();
  const navigate = useNavigate();
  // const { t } = useTranslation('translation', { keyPrefix: 'sidebar' });




  const [openLogoutModal, setOpenLogoutModal] = useState(false);



  //  دالة تنفيذ تسجيل الخروج الفعلي
  const handleConfirmLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setOpenLogoutModal(false);
    navigate("/"); 
  };

  

  return (
    <SidebarContainer elevation={0} variant="outlined">
      {/* =======================================================================================
      1.   الجزء العلوي: البروفايل 
      =======================================================================================  */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3, px: 2 }}>
        <Avatar
          src={userAvatar}
          sx={{
            width: 35,
            height: 35,
            bgcolor: "primary.main",
            fontWeight: "bold",
          }}
        >
          {userRole
            ? userRole.split(":").pop().trim().charAt(0).toUpperCase()
            : "U"}
        </Avatar>

      
        <Typography
          variant="body1"
          fontWeight="bold"
          sx={{ color: "text.primary", textTransform: "capitalize" }}
        >
          {userRole}
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* =======================================================================================
       2.  الروابط الوسطى 
        =======================================================================================  */}

      <List sx={{ flexGrow: 1 }}>
       {menuItems.map((item) => {
          const currentPath = location.pathname.toLowerCase();
          const itemPath = item.path.toLowerCase();

          const isActive = item.path.startsWith("/")
            ? currentPath === itemPath
            : currentPath.includes(itemPath);

          return (
            <NavItem
              key={item.text}
              active={isActive}
              onClick={() => navigate(item.path)}
            >
              {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
              <ListItemText primary={item.text} />
            </NavItem>
          );
        })}
      </List>

      {/* =======================================================================================
      3.  الجزء السفلي: الإعدادات والخروج 
     =======================================================================================  */}
  <Divider sx={{ mb: 2 }} />

      <List>
        <NavItem onClick={() => navigate("/adminlayout/settings")}>
          <ListItemIcon>
            <SettingsOutlinedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Settings" />
        </NavItem>

        <NavItem
          sx={{ color: "error.main", "& .MuiListItemIcon-root": { color: "error.main" } }}
          onClick={() => setOpenLogoutModal(true)}
        >
          <ListItemIcon>
            <LogoutOutlinedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </NavItem>
      </List>

      <ConfirmLogoutModal
        open={openLogoutModal}
        onClose={() => setOpenLogoutModal(false)}
        onConfirm={handleConfirmLogout}
      />

      {/* <SettingsModal
        open={openSettingsModal}
        onClose={() => setOpenSettingsModal(false)}
      /> */}
    </SidebarContainer>
  );
};

export default Sidebar;
