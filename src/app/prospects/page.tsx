"use client";

import React from "react";
import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import {
  getProspects,
  createProspect,
  editProspect,
  deleteProspect,
  ProspectDTO,
  ProspectForEditDTO
} from "../services/prospectService";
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

export default function ProspectsPage() {
    const [prospects, setProspects] = useState<ProspectDTO[]>([]);
    const [selectedProspect, setSelectedProspect] = useState<ProspectDTO | null>(null);
    const [openFormDialog, setOpenFormDialog] = useState(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [openDetailDialog, setOpenDetailDialog] = useState(false);
    const [openDetailDrawer, setOpenDetailDrawer] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    useEffect(() => {
        loadProspects();
      }, []);
    
      async function loadProspects() {
        const data = await getProspects();
        setProspects(data);
      }
    
      async function handleDeleteConfirm() {
        if (selectedProspect?.id) {
          await deleteProspect(selectedProspect.id);
          setProspects((prev) => prev.filter((c) => c.id !== selectedProspect.id));
        }
        setOpenDeleteDialog(false);
      }
    
      const formik = useFormik({
        initialValues: {
          company: "",
          primary_contact: "",
          primary_email: "",
          phone: "",
        },
        validationSchema: Yup.object({
          company: Yup.string().required("Le nom de l'entreprise est obligatoire"),
          primary_contact: Yup.string().required("Le nom du contact est obligatoire"),
          primary_email: Yup.string().email("Email invalide").required("L'email est obligatoire"),
          phone: Yup.string().required("Le téléphone est obligatoire"),
        }),
        onSubmit: async (values, { resetForm }) => {
          if (editingId) {
            const prospectForEdit: ProspectForEditDTO = {
              id: editingId,
              ...values,  
            };
            const updated = await editProspect(prospectForEdit);
            setProspects((prev) =>
              prev.map((c) => (c.id === editingId ? updated : c))
            );
          } else {
            const newProspect = await createProspect(values);
            setProspects((prev) => [...prev, newProspect]);
          }
          resetForm();
          setEditingId(null);
          setOpenFormDialog(false);
        },
      });
    
      function startEdit(prospect: ProspectDTO) {
        if(prospect?.id && prospect?.company && prospect?.primary_contact && prospect?.primary_email && prospect?.phone)
        {
          setEditingId(prospect.id);
          formik.setValues({
            company: prospect.company,
            primary_contact: prospect.primary_contact,
            primary_email: prospect.primary_email,
            phone: prospect.phone 
          });
          setOpenFormDialog(true);
        }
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
        🧑‍💼 Liste des Prospects
      </Typography>

      {/* Liste des commerciaux */}
      
      <List sx={{ mt: 4, bgcolor: "background.paper", borderRadius: 2, boxShadow: 2 }}>
  {prospects.map((c, index) => (
    <React.Fragment key={c.id}>
      <ListItem
        secondaryAction={
          <>
            <Tooltip title="Détails">
              <IconButton
                edge="end"
                color="info"
                onClick={() => {
                  setSelectedProspect(c);
                  setOpenDetailDrawer(true);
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
                  setSelectedProspect(c);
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
  primary={c.company}
  secondary={
    <>
      <Typography variant="body2" color="text.primary">
        Contact: {c.primary_contact}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Email: {c.primary_email}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Téléphone: {c.phone}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Statut: {c.statusName}
      </Typography>
    </>
  }
/>
      </ListItem>

      {index < prospects.length - 1 && <Divider variant="inset" component="li" />}
    </React.Fragment>
  ))}
</List>

      {/* Bouton flottant pour ajouter */}
      <Tooltip title="Ajouter un prospect">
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
        <DialogTitle>{editingId ? "✏️ Modifier un prospect" : "➕ Ajouter un prospect"}</DialogTitle>
        <DialogContent>
          <Box
            component="form"
            onSubmit={formik.handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}
          >
            <TextField
              label="Nom de l'entreprise"
              name="company"
              value={formik.values.company}
              onChange={formik.handleChange}
              error={formik.touched.company && Boolean(formik.errors.company)}
              helperText={formik.touched.company && formik.errors.company}
              fullWidth
            />
            <TextField
              label="contact de l'entreprise"
              name="primary_contact"
              value={formik.values.primary_contact}
              onChange={formik.handleChange}
              error={formik.touched.primary_contact && Boolean(formik.errors.primary_contact)}
              helperText={formik.touched.primary_contact && formik.errors.primary_contact}
              fullWidth
            />
            <TextField
              label="Email du contact"
              name="primary_email"
              type="email"
              value={formik.values.primary_email}
              onChange={formik.handleChange}
              error={formik.touched.primary_email && Boolean(formik.errors.primary_email)}
              helperText={formik.touched.primary_email && formik.errors.primary_email}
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
        {selectedProspect && (
          <Box>
            <Typography><strong>Nom de l'entreprise:</strong> {selectedProspect.company}</Typography>
            <Typography><strong>Contact:</strong> {selectedProspect.primary_contact}</Typography>
            <Typography><strong>Email du contact:</strong> {selectedProspect.primary_email}</Typography>
            <Typography><strong>Téléphone:</strong> {selectedProspect.phone}</Typography>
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
          {selectedProspect && (
            <Typography>
              Voulez-vous vraiment supprimer <strong>{selectedProspect.company}</strong> ?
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