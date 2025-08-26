"use client";

import React from "react";
import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import {
  getCommercials,
  createCommercial,
  updateCommercial,
  deleteCommercial,
  Commercial,
} from "../services/commercialService";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
} from "@mui/material";
import {
  Box,
  Button,
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Drawer,
  Divider,
  Fab,
  Tooltip,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import InfoIcon from "@mui/icons-material/Info";
import PersonIcon from '@mui/icons-material/Person';

export default function CommercialsPage() {
  const [commercials, setCommercials] = useState<Commercial[]>([]);
  const [selectedCommercial, setSelectedCommercial] = useState<Commercial | null>(null);
  const [openFormDialog, setOpenFormDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openDetailDialog, setOpenDetailDialog] = useState(false);
  const [openDetailDrawer, setOpenDetailDrawer] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    loadCommercials();
  }, []);

  async function loadCommercials() {
    const data = await getCommercials();
    setCommercials(data);
  }

  async function handleDeleteConfirm() {
    if (selectedCommercial) {
      await deleteCommercial(selectedCommercial.id);
      setCommercials((prev) => prev.filter((c) => c.id !== selectedCommercial.id));
    }
    setOpenDeleteDialog(false);
  }

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Le nom est obligatoire"),
      email: Yup.string().email("Email invalide").required("L'email est obligatoire"),
      phone: Yup.string().required("Le téléphone est obligatoire"),
    }),
    onSubmit: async (values, { resetForm }) => {
      if (editingId) {
        const updated = await updateCommercial({ id: editingId, ...values });
        setCommercials((prev) =>
          prev.map((c) => (c.id === editingId ? updated : c))
        );
      } else {
        const newCommercial = await createCommercial(values);
        setCommercials((prev) => [...prev, newCommercial]);
      }
      resetForm();
      setEditingId(null);
      setOpenFormDialog(false);
    },
  });

  function startEdit(commercial: Commercial) {
    setEditingId(commercial.id);
    formik.setValues({
      name: commercial.name,
      email: commercial.email,
      phone: commercial.phone,
    });
    setOpenFormDialog(true);
  }

  function startCreate() {
    setEditingId(null);
    formik.resetForm();
    setOpenFormDialog(true);
  }

  return (

    <Box sx={{ display: "flex" }}>
      {/* Sidebar à gauche */}
      <Sidebar />

      {/* Contenu principal */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>

    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Typography variant="h4" gutterBottom textAlign="center" fontWeight="bold">
        🧑‍💼 Liste des Commerciaux
      </Typography>

      {/* Liste des commerciaux */}
      
      <List sx={{ mt: 4, bgcolor: "background.paper", borderRadius: 2, boxShadow: 2 }}>
  {commercials.map((c, index) => (
    <React.Fragment key={c.id}>
      <ListItem
        secondaryAction={
          <>
            <Tooltip title="Détails">
              <IconButton
                edge="end"
                color="info"
                onClick={() => {
                  setSelectedCommercial(c);
                  setOpenDetailDialog(true);
                }}
              >
                <InfoIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Modifier">
              <IconButton
                edge="end"
                color="warning"
                onClick={() => startEdit(c)}
              >
                <EditIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Supprimer">
              <IconButton
                edge="end"
                color="error"
                onClick={() => {
                  setSelectedCommercial(c);
                  setOpenDeleteDialog(true);
                }}
              >
                <DeleteIcon />
              </IconButton>
            </Tooltip>
          </>
        }
      >
        <ListItemAvatar>
          <Avatar>
            <PersonIcon />
          </Avatar>
        </ListItemAvatar>
        <ListItemText
          primary={c.name}
          secondary={`${c.email} • ${c.phone}`}
        />
      </ListItem>

      {index < commercials.length - 1 && <Divider variant="inset" component="li" />}
    </React.Fragment>
  ))}
</List>

      {/* Bouton flottant pour ajouter */}
      <Tooltip title="Ajouter un commercial">
        <Fab
          color="success"
          aria-label="add"
          onClick={startCreate}
          sx={{
            position: "fixed",
            bottom: 30,
            right: 30,
            boxShadow: 4,
          }}
        >
          <AddIcon />
        </Fab>
      </Tooltip>

      {/* Dialog formulaire */}
      <Dialog open={openFormDialog} onClose={() => setOpenFormDialog(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editingId ? "✏️ Modifier un commercial" : "➕ Ajouter un commercial"}</DialogTitle>
        <DialogContent>
          <Box
            component="form"
            onSubmit={formik.handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}
          >
            <TextField
              label="Nom"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              fullWidth
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              fullWidth
            />
            <TextField
              label="Téléphone"
              name="phone"
              value={formik.values.phone}
              onChange={formik.handleChange}
              error={formik.touched.phone && Boolean(formik.errors.phone)}
              helperText={formik.touched.phone && formik.errors.phone}
              fullWidth
            />

            <DialogActions sx={{ justifyContent: "space-between", pt: 3 }}>
              <Button onClick={() => setOpenFormDialog(false)}>Annuler</Button>
              <Button type="submit" variant="contained" color="success">
                {editingId ? "Mettre à jour" : "Ajouter"}
              </Button>
            </DialogActions>
          </Box>
        </DialogContent>
      </Dialog>

      {/* Drawer Détail */}
      <Drawer
        anchor="right"
        open={openDetailDrawer}
        onClose={() => setOpenDetailDrawer(false)}
        PaperProps={{ sx: { width: 300, p: 2 } }}
      >
        <Typography variant="h6" gutterBottom>
          📝 Détails du commercial
        </Typography>
        {selectedCommercial && (
          <Box>
            <Typography><strong>Nom:</strong> {selectedCommercial.name}</Typography>
            <Typography><strong>Email:</strong> {selectedCommercial.email}</Typography>
            <Typography><strong>Téléphone:</strong> {selectedCommercial.phone}</Typography>
          </Box>
        )}
        <Box mt={3}>
          <Button fullWidth onClick={() => setOpenDetailDrawer(false)} variant="outlined">
            Fermer
          </Button>
        </Box>
      </Drawer>

      {/* Dialog Suppression */}
      <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
        <DialogTitle>❌ Confirmer la suppression</DialogTitle>
        <DialogContent>
          {selectedCommercial && (
            <Typography>
              Voulez-vous vraiment supprimer <strong>{selectedCommercial.name}</strong> ?
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>Annuler</Button>
          <Button variant="contained" color="error" onClick={handleDeleteConfirm}>
            Supprimer
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
     </Box>
    </Box>
  );
}