"use client";

import * as React from "react";
import { useState } from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Typography,
  Toolbar,
  Divider,
  Box,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";

import StoreIcon from "@mui/icons-material/Store";
import PersonIcon from "@mui/icons-material/Person";
import GroupIcon from "@mui/icons-material/Group";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import DescriptionIcon from "@mui/icons-material/Description";
import ReceiptIcon from "@mui/icons-material/Receipt";
import PaymentIcon from "@mui/icons-material/Payment";
import ListAltIcon from "@mui/icons-material/ListAlt";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import Link from "next/link";
import { usePathname } from "next/navigation";

type MenuItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

const drawerWidth = 240;

const menuItems: MenuItem[] = [
  { label: "Commercials", href: "/commercials", icon: <StoreIcon /> },
  { label: "Prospects", href: "/prospects", icon: <PersonIcon /> },
  { label: "Customers", href: "/customers", icon: <GroupIcon /> },
  { label: "Proposals", href: "/proposals", icon: <LightbulbIcon /> },
  { label: "Estimates", href: "/estimates", icon: <DescriptionIcon /> },
  { label: "Invoices", href: "/invoices", icon: <ReceiptIcon /> },
  { label: "Payments", href: "/payments", icon: <PaymentIcon /> },
  { label: "Listings", href: "/listings", icon: <ListAltIcon /> },
  { label: "Purchase Orders", href: "/purchase-orders", icon: <ShoppingCartIcon /> },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Box sx={{ display: "flex" }}>
      {/* IconButton TOUJOURS visible */}
      <IconButton
        aria-label="toggle drawer"
        onClick={() => setOpen(!open)}
        sx={{
          m: 1,
          position: "fixed", // reste toujours visible
          top: 16,
          left: 16,
          zIndex: 1300,
          color: "white",
          backgroundColor: open ? "primary.main" : "grey.800",
          "&:hover": {
            backgroundColor: open ? "primary.dark" : "grey.700",
          },
        }}
      >
        {open ? <ChevronLeftIcon /> : <MenuIcon />}
      </IconButton>

      {/* Drawer */}
      <Drawer
        variant="persistent"
        open={open}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            background: "linear-gradient(180deg, #004d40 0%, #263238 100%)",
            color: "white",
          },
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 2,
            backgroundColor: "primary.main",
            color: "white",
          }}
        >
          <Typography variant="h6" fontWeight="bold">
            ClientConnect
          </Typography>
        </Toolbar>
        <Divider sx={{ borderColor: "rgba(255,255,255,0.2)" }} />

        <List>
          {menuItems.map((item, index) => {
            const active = pathname === item.href;

            return (
              <Link key={index} href={item.href} passHref>
                <ListItem disablePadding>
                  <ListItemButton
                    sx={{
                      borderRadius: 1,
                      mx: 1,
                      mb: 0.5,
                      color: active ? "primary.main" : "white",
                      backgroundColor: active
                        ? "rgba(255,255,255,0.15)"
                        : "transparent",
                      "&:hover": {
                        backgroundColor: "rgba(255,255,255,0.2)",
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        color: active ? "primary.main" : "white",
                        minWidth: 40,
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        fontWeight: active ? "bold" : "normal",
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              </Link>
            );
          })}
        </List>
      </Drawer>
    </Box>
  );
}