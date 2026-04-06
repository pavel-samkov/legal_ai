import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Paper,
  Stack,
  Typography
} from "@mui/material";
import GavelRoundedIcon from "@mui/icons-material/GavelRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import HistoryEduRoundedIcon from "@mui/icons-material/HistoryEduRounded";
import { Link as RouterLink } from "react-router-dom";

const capabilities = [
  {
    title: "Ask legal questions with context",
    body: "Run retrieval-based answers over contracts, internal playbooks, and prior matter files.",
    icon: <AutoAwesomeRoundedIcon />
  },
  {
    title: "Upload and organize evidence",
    body: "Bring intake documents into one indexed repository with matter tags and status controls.",
    icon: <DescriptionOutlinedIcon />
  },
  {
    title: "Control compliance posture",
    body: "Keep privileged content visible to the right team and monitor which knowledge bases are active.",
    icon: <ShieldOutlinedIcon />
  }
];

const workflow = [
  "Collect contracts, case files, policies, and supporting evidence.",
  "Index the documents in a secured vector-ready knowledge base.",
  "Let legal teams query the system through guided RAG chat flows."
];

export default function LandingPage() {
  return (
    <Stack spacing={4}>
      <Paper
        sx={{
          overflow: "hidden",
          p: { xs: 3, md: 5 },
          borderRadius: 6,
          background:
            "linear-gradient(135deg, rgba(8,57,45,0.96) 0%, rgba(15,90,70,0.94) 55%, rgba(192,138,46,0.88) 100%)",
          color: "common.white"
        }}
      >
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, lg: 7 }}>
            <Chip
              label="Legal service landing page"
              sx={{
                mb: 2,
                bgcolor: "rgba(255,255,255,0.12)",
                color: "common.white"
              }}
            />
            <Typography variant="h1" sx={{ mb: 2, maxWidth: 720 }}>
              A legal workspace for intake, research, and AI-assisted answers.
            </Typography>
            <Typography
              variant="h6"
              sx={{ maxWidth: 640, opacity: 0.82, fontWeight: 400 }}
            >
              Lexora is designed for law firms and in-house teams that need a
              clean, high-trust interface to review documents, query an LLM with
              retrieval, and centralize their legal knowledge.
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={4}>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                component={RouterLink}
                to="/chat"
                sx={{ color: "#1d1708" }}
              >
                Explore legal chat
              </Button>
              <Button
                variant="outlined"
                size="large"
                component={RouterLink}
                to="/documents"
                sx={{
                  borderColor: "rgba(255,255,255,0.34)",
                  color: "common.white"
                }}
              >
                Open document intake
              </Button>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, lg: 5 }}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 5,
                bgcolor: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(12px)"
              }}
            >
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between">
                  <Box>
                    <Typography variant="overline" sx={{ opacity: 0.76 }}>
                      Matter activity
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      128 active files
                    </Typography>
                  </Box>
                  <Avatar
                    variant="rounded"
                    sx={{ bgcolor: "rgba(255,255,255,0.14)", width: 52, height: 52 }}
                  >
                    <GavelRoundedIcon />
                  </Avatar>
                </Stack>
                <Box>
                  <Stack direction="row" justifyContent="space-between" mb={1}>
                    <Typography variant="body2">Knowledge base coverage</Typography>
                    <Typography variant="body2">82%</Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={82}
                    sx={{
                      height: 10,
                      borderRadius: 999,
                      bgcolor: "rgba(255,255,255,0.18)"
                    }}
                  />
                </Box>
                <List sx={{ py: 0 }}>
                  {[
                    "Contract review playbooks loaded",
                    "Litigation archive connected",
                    "Privilege filters enabled"
                  ].map((item) => (
                    <ListItem key={item} disableGutters>
                      <ListItemAvatar>
                        <Avatar
                          sx={{
                            width: 36,
                            height: 36,
                            bgcolor: "rgba(255,255,255,0.14)"
                          }}
                        >
                          <AutoAwesomeRoundedIcon fontSize="small" />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText primary={item} />
                    </ListItem>
                  ))}
                </List>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3}>
        {capabilities.map((item) => (
          <Grid key={item.title} size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: "100%", borderRadius: 5 }}>
              <CardContent sx={{ p: 3.5 }}>
                <Avatar variant="rounded" sx={{ mb: 2, bgcolor: "primary.main", width: 52, height: 52 }}>
                  {item.icon}
                </Avatar>
                <Typography variant="h5" sx={{ mb: 1.5 }}>
                  {item.title}
                </Typography>
                <Typography color="text.secondary">{item.body}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <Card sx={{ borderRadius: 5 }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography variant="h4" sx={{ mb: 3 }}>
                What users can do inside the service
              </Typography>
              <Grid container spacing={2}>
                {[
                  {
                    title: "Research",
                    text: "Ask targeted questions about precedent, clauses, deadlines, and obligations.",
                    icon: <HistoryEduRoundedIcon />
                  },
                  {
                    title: "Compare",
                    text: "Review answers against source excerpts and compare internal versions of legal text.",
                    icon: <CompareArrowsRoundedIcon />
                  },
                  {
                    title: "Track",
                    text: "Monitor matter readiness, document coverage, and indexing progress from one console.",
                    icon: <ShieldOutlinedIcon />
                  }
                ].map((item) => (
                  <Grid key={item.title} size={{ xs: 12, md: 4 }}>
                    <Paper
                      sx={{
                        p: 2.5,
                        borderRadius: 4,
                        bgcolor: "background.default",
                        height: "100%"
                      }}
                    >
                      <Avatar variant="rounded" sx={{ mb: 2, bgcolor: "secondary.main", color: "#2f2411" }}>
                        {item.icon}
                      </Avatar>
                      <Typography variant="h6" sx={{ mb: 1 }}>
                        {item.title}
                      </Typography>
                      <Typography color="text.secondary">{item.text}</Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <Card sx={{ borderRadius: 5, height: "100%" }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography variant="h5" sx={{ mb: 3 }}>
                Suggested workflow
              </Typography>
              <Stack spacing={2.5}>
                {workflow.map((step, index) => (
                  <Stack key={step} direction="row" spacing={2} alignItems="flex-start">
                    <Avatar sx={{ bgcolor: "primary.main", mt: 0.5 }}>{index + 1}</Avatar>
                    <Typography color="text.secondary">{step}</Typography>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  );
}
