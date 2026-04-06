import { useMemo, useState } from "react";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery
} from "@mui/material";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import FolderOpenOutlinedIcon from "@mui/icons-material/FolderOpenOutlined";
import GavelRoundedIcon from "@mui/icons-material/GavelRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import { alpha, useTheme } from "@mui/material/styles";
import { NavLink, Outlet, useLocation } from "react-router-dom";

const drawerWidth = 280;

const navigationItems = [
  { label: "Overview", path: "/", icon: <DashboardOutlinedIcon /> },
  { label: "Legal Chat", path: "/chat", icon: <ChatOutlinedIcon /> },
  { label: "Documents", path: "/documents", icon: <FolderOpenOutlinedIcon /> }
];

export default function AppShell() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pageTitle = useMemo(() => {
    if (location.pathname === "/chat") {
      return "LLM + RAG Legal Workspace";
    }

    if (location.pathname === "/documents") {
      return "Document Intake & Indexing";
    }

    return "Legal Service Platform";
  }, [location.pathname]);

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        p: 2,
        display: "flex",
        flexDirection: "column",
        background:
          "linear-gradient(180deg, rgba(255,253,248,0.96) 0%, rgba(247,241,230,0.96) 100%)"
      }}
    >
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ px: 1.5, py: 2 }}>
        <Avatar variant="rounded" sx={{ bgcolor: "primary.main", width: 46, height: 46 }}>
          <GavelRoundedIcon />
        </Avatar>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Lexora
          </Typography>
          <Typography variant="body2" color="text.secondary">
            AI legal operations
          </Typography>
        </Box>
      </Stack>

      <Divider sx={{ mb: 2 }} />

      <List sx={{ display: "grid", gap: 1 }}>
        {navigationItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={NavLink}
            to={item.path}
            end={item.path === "/"}
            onClick={() => setMobileOpen(false)}
            sx={{
              minHeight: 54,
              borderRadius: 3,
              color: "text.primary",
              "&.active": {
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                color: "primary.main"
              }
            }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>

      <Box sx={{ flexGrow: 1 }} />

      <Box
        sx={{
          p: 2,
          borderRadius: 4,
          bgcolor: "primary.dark",
          color: "common.white"
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
          Ready for intake
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.82, mb: 2 }}>
          Route new matters, chat over evidence, and centralize policy files.
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, rgba(192,138,46,0.12) 0, transparent 35%), radial-gradient(circle at top right, rgba(15,90,70,0.14) 0, transparent 28%), #f3efe6"
      }}
    >
      <AppBar
        position="fixed"
        color="transparent"
        elevation={0}
        sx={{
          width: { lg: `calc(100% - ${drawerWidth}px)` },
          ml: { lg: `${drawerWidth}px` },
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(20, 35, 29, 0.08)",
          bgcolor: "rgba(243, 239, 230, 0.72)"
        }}
      >
        <Toolbar sx={{ minHeight: 78 }}>
          {!isDesktop && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setMobileOpen(true)}
              sx={{ mr: 1.5 }}
            >
              <MenuRoundedIcon />
            </IconButton>
          )}

          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="overline" color="primary.main">
              Legal AI Platform
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {pageTitle}
            </Typography>
          </Box>

          <IconButton color="inherit">
            <Badge color="secondary" variant="dot">
              <NotificationsNoneRoundedIcon />
            </Badge>
          </IconButton>
          <Avatar sx={{ ml: 2, bgcolor: "secondary.main", color: "#2f2411" }}>
            LP
          </Avatar>
        </Toolbar>
      </AppBar>

      <Box sx={{ display: "flex" }}>
        <Box component="nav" sx={{ width: { lg: drawerWidth }, flexShrink: { lg: 0 } }}>
          {isDesktop ? (
            <Drawer
              variant="permanent"
              open
              PaperProps={{
                sx: {
                  width: drawerWidth,
                  boxSizing: "border-box",
                  borderRight: "1px solid rgba(20, 35, 29, 0.08)"
                }
              }}
            >
              {drawerContent}
            </Drawer>
          ) : (
            <Drawer
              variant="temporary"
              open={mobileOpen}
              onClose={() => setMobileOpen(false)}
              ModalProps={{ keepMounted: true }}
              PaperProps={{
                sx: {
                  width: drawerWidth,
                  boxSizing: "border-box"
                }
              }}
            >
              {drawerContent}
            </Drawer>
          )}
        </Box>

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            px: { xs: 2, md: 4 },
            pt: { xs: 12, md: 13 },
            pb: 4
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
