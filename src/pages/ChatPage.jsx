import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import SourceOutlinedIcon from "@mui/icons-material/SourceOutlined";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";

const messages = [
  {
    role: "assistant",
    title: "Lexora Assistant",
    text: "I reviewed the indexed employment agreement templates and can answer questions with source-backed excerpts."
  },
  {
    role: "user",
    title: "Counsel",
    text: "Which clauses usually need escalation when a non-compete appears in an EU employment contract?"
  },
  {
    role: "assistant",
    title: "Lexora Assistant",
    text: "Typical escalation points include enforceability by jurisdiction, duration limits, geographic scope, and post-termination compensation. The answer panel can cite policy memos and prior clause annotations."
  }
];

const sources = [
  "Employment Policy Handbook v4",
  "EU Labor Clause Review Memo",
  "Template Agreement Commentary"
];

export default function ChatPage() {
  return (
    <Stack spacing={3}>
      <GridHeader />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xl: "minmax(0, 1.8fr) minmax(320px, 0.9fr)" },
          gap: 3
        }}
      >
        <Card sx={{ borderRadius: 5, minHeight: 680 }}>
          <CardContent
            sx={{
              p: 0,
              height: "100%",
              display: "grid",
              gridTemplateRows: "1fr auto"
            }}
          >
            <Stack spacing={0} sx={{ p: 3 }}>
              {messages.map((message, index) => (
                <Box key={`${message.role}-${index}`} sx={{ mb: 2.5 }}>
                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="flex-start"
                    justifyContent={message.role === "user" ? "flex-end" : "flex-start"}
                  >
                    {message.role === "assistant" && (
                      <Avatar sx={{ bgcolor: "primary.main" }}>
                        <SmartToyOutlinedIcon />
                      </Avatar>
                    )}

                    <Paper
                      sx={{
                        maxWidth: "78%",
                        p: 2.25,
                        borderRadius: 4,
                        bgcolor: message.role === "user" ? "primary.main" : "background.default",
                        color: message.role === "user" ? "common.white" : "text.primary"
                      }}
                    >
                      <Typography variant="subtitle2" sx={{ mb: 0.75, fontWeight: 700 }}>
                        {message.title}
                      </Typography>
                      <Typography variant="body1">{message.text}</Typography>
                    </Paper>

                    {message.role === "user" && (
                      <Avatar sx={{ bgcolor: "secondary.main", color: "#2f2411" }}>
                        <PersonOutlineRoundedIcon />
                      </Avatar>
                    )}
                  </Stack>
                </Box>
              ))}
            </Stack>

            <Box sx={{ p: 3, pt: 0 }}>
              <Paper
                sx={{
                  p: 2,
                  borderRadius: 4,
                  border: "1px solid rgba(20, 35, 29, 0.08)"
                }}
              >
                <TextField
                  fullWidth
                  multiline
                  minRows={3}
                  placeholder="Ask a legal question about your indexed contracts, policies, or case documents..."
                  variant="standard"
                  InputProps={{ disableUnderline: true }}
                />
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1.5}
                  justifyContent="space-between"
                  alignItems={{ xs: "stretch", sm: "center" }}
                  mt={2}
                >
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    <Chip label="RAG enabled" color="primary" variant="outlined" />
                    <Chip label="Jurisdiction: EU" variant="outlined" />
                    <Chip label="Matter: Employment" variant="outlined" />
                  </Stack>
                  <Button variant="contained" size="large">
                    Send question
                  </Button>
                </Stack>
              </Paper>
            </Box>
          </CardContent>
        </Card>

        <Stack spacing={3}>
          <Card sx={{ borderRadius: 5 }}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" justifyContent="space-between" mb={2}>
                <Typography variant="h6">Retrieved sources</Typography>
                <Avatar variant="rounded" sx={{ bgcolor: "background.default" }}>
                  <SourceOutlinedIcon color="primary" />
                </Avatar>
              </Stack>
              <List sx={{ py: 0 }}>
                {sources.map((source) => (
                  <ListItem
                    key={source}
                    disableGutters
                    sx={{
                      px: 0,
                      py: 1.25,
                      borderBottom: "1px solid rgba(20, 35, 29, 0.08)"
                    }}
                  >
                    <ListItemText
                      primary={source}
                      secondary="Relevant excerpts and annotations would appear here."
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 5 }}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" justifyContent="space-between" mb={2}>
                <Typography variant="h6">Chat controls</Typography>
                <Avatar variant="rounded" sx={{ bgcolor: "background.default" }}>
                  <TuneRoundedIcon color="primary" />
                </Avatar>
              </Stack>
              <Stack spacing={1.5}>
                {[
                  "Choose knowledge bases",
                  "Set response style",
                  "Enable clause highlighting",
                  "Restrict results to privileged folders"
                ].map((item) => (
                  <Paper key={item} sx={{ p: 1.75, borderRadius: 3, bgcolor: "background.default" }}>
                    <Typography>{item}</Typography>
                  </Paper>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </Stack>
  );
}

function GridHeader() {
  return (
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
              Legal chat with retrieval-backed answers
            </Typography>
            <Typography color="text.secondary">
              This layout is prepared for an LLM RAG workflow with chat history,
              prompt entry, source citations, and workspace controls.
            </Typography>
          </Box>
          <Stack direction="row" spacing={1.5}>
            <Button variant="outlined">New thread</Button>
            <Button variant="contained">Connect model</Button>
          </Stack>
        </Stack>
        <Divider sx={{ my: 3 }} />
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <Chip label="Source-grounded answers" />
          <Chip label="Matter-specific filters" />
          <Chip label="Review-ready citations" />
        </Stack>
      </CardContent>
    </Card>
  );
}
