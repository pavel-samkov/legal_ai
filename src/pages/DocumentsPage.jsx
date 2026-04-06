import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography
} from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import FolderZipOutlinedIcon from "@mui/icons-material/FolderZipOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";

const rows = [
  {
    name: "Master Services Agreement.pdf",
    matter: "Commercial",
    status: "Indexed",
    access: "Partner team"
  },
  {
    name: "Employment Policy Addendum.docx",
    matter: "HR",
    status: "Processing",
    access: "Internal legal"
  },
  {
    name: "Discovery Bundle 03.zip",
    matter: "Litigation",
    status: "Queued",
    access: "Case room"
  }
];

export default function DocumentsPage() {
  return (
    <Stack spacing={3}>
      <Card sx={{ borderRadius: 5 }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            spacing={2}
            alignItems={{ xs: "flex-start", md: "center" }}
          >
            <Box>
              <Typography variant="h4" sx={{ mb: 1 }}>
                Upload documents into the legal knowledge base
              </Typography>
              <Typography color="text.secondary">
                This view is prepared for file ingestion, metadata tagging,
                permission controls, and indexing status tracking.
              </Typography>
            </Box>
            <Button variant="contained" size="large" startIcon={<CloudUploadOutlinedIcon />}>
              Add files
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xl: "minmax(320px, 0.9fr) minmax(0, 1.7fr)" },
          gap: 3
        }}
      >
        <Stack spacing={3}>
          <Card sx={{ borderRadius: 5 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2.5 }}>
                Intake form
              </Typography>
              <Stack spacing={2}>
                <TextField label="Matter name" placeholder="M&A due diligence" fullWidth />
                <TextField label="Document type" select fullWidth defaultValue="Contract">
                  {["Contract", "Policy", "Evidence", "Court filing"].map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField label="Access group" placeholder="Internal legal only" fullWidth />
                <TextField
                  label="Description"
                  multiline
                  minRows={4}
                  placeholder="Summarize what this document set contains."
                  fullWidth
                />
                <Button variant="contained" size="large">
                  Prepare upload
                </Button>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 5 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2.5 }}>
                Processing status
              </Typography>
              <Stack spacing={2}>
                <Paper sx={{ p: 2, borderRadius: 4, bgcolor: "background.default" }}>
                  <Stack direction="row" justifyContent="space-between" mb={1}>
                    <Typography>OCR and text extraction</Typography>
                    <Typography>74%</Typography>
                  </Stack>
                  <LinearProgress variant="determinate" value={74} />
                </Paper>
                <Paper sx={{ p: 2, borderRadius: 4, bgcolor: "background.default" }}>
                  <Stack direction="row" justifyContent="space-between" mb={1}>
                    <Typography>Metadata tagging</Typography>
                    <Typography>52%</Typography>
                  </Stack>
                  <LinearProgress variant="determinate" value={52} color="secondary" />
                </Paper>
              </Stack>
            </CardContent>
          </Card>
        </Stack>

        <Stack spacing={3}>
          <Card sx={{ borderRadius: 5 }}>
            <CardContent sx={{ p: 3 }}>
              <Stack
                direction={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                spacing={2}
                alignItems={{ xs: "flex-start", md: "center" }}
                mb={2}
              >
                <Typography variant="h6">Repository snapshot</Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Chip icon={<FolderZipOutlinedIcon />} label="48 repositories" />
                  <Chip icon={<VerifiedUserOutlinedIcon />} label="Role-based access" />
                </Stack>
              </Stack>

              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>File</TableCell>
                    <TableCell>Matter</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Access</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow key={row.name}>
                      <TableCell>{row.name}</TableCell>
                      <TableCell>{row.matter}</TableCell>
                      <TableCell>
                        <Chip
                          label={row.status}
                          color={row.status === "Indexed" ? "primary" : "default"}
                          variant={row.status === "Indexed" ? "filled" : "outlined"}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{row.access}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 5 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2.5 }}>
                Recent uploads
              </Typography>
              <List sx={{ py: 0 }}>
                {[
                  "Vendor Agreement Annexes",
                  "Litigation Evidence Batch A",
                  "Data Retention Policy 2026"
                ].map((item) => (
                  <ListItem
                    key={item}
                    disableGutters
                    sx={{ py: 1.5, borderBottom: "1px solid rgba(20, 35, 29, 0.08)" }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: "background.default", color: "primary.main" }}>
                        <InsertDriveFileOutlinedIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={item}
                      secondary="Awaiting review, classification, and embedding."
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </Stack>
  );
}
