// // FormPage.js
// import React, { useState } from "react";
// import {
//   Container,
//   Typography,
//   Box,
//   TextField,
//   Button,
//   Paper,
//   Drawer,
//   List,
//   ListItem,
//   ListItemText,
//   Tabs,
//   Tab,
//   Tooltip,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Alert,
//   Breadcrumbs,
//   Link,
//   ButtonGroup,
//   Chip,
//   Divider,
//   Fab,
//   Menu,
//   MenuItem,
//   LinearProgress,
//   Pagination,
//   Popover,
//   Rating,
// } from "@mui/material";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import AddIcon from "@mui/icons-material/Add";

// export default function FormPage() {
//   const [tab, setTab] = useState(0);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [rating, setRating] = useState(3);
//   const open = Boolean(anchorEl);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Application submitted successfully!");
//   };

//   const handleMenuClick = (event) => {
//     setAnchorEl(event.currentTarget);
//   };
//   const handleMenuClose = () => {
//     setAnchorEl(null);
//   };

//   return (
//     <Container sx={{ mt: 3 }}>
//       {/* Breadcrumbs */}
//       <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
//         <Link underline="hover" color="inherit" href="/">
//           Home
//         </Link>
//         <Typography color="text.primary">Application Form</Typography>
//       </Breadcrumbs>

//       {/* Tabs */}
//       <Tabs value={tab} onChange={(e, val) => setTab(val)} sx={{ mb: 2 }}>
//         <Tab label="Form" />
//         <Tab label="Info" />
//       </Tabs>

//       <Paper elevation={3} sx={{ p: 3 }}>
//         <Typography variant="h5" gutterBottom>
//           Application Form
//         </Typography>

//         {/* Alert */}
//         <Alert severity="info" sx={{ mb: 2 }}>
//           Please fill all required fields before submitting.
//         </Alert>

//         {/* Form */}
//         <Box component="form" onSubmit={handleSubmit}>
//           <Tooltip title="Enter your full name">
//             <TextField fullWidth label="Full Name" margin="normal" required />
//           </Tooltip>
//           <TextField
//             fullWidth
//             label="Email"
//             type="email"
//             margin="normal"
//             required
//           />
//           <TextField
//             fullWidth
//             label="Phone Number"
//             type="tel"
//             margin="normal"
//             required
//           />
//           <TextField
//             fullWidth
//             label="Course Interested"
//             margin="normal"
//             required
//           />

//           {/* Button Group */}
//           <ButtonGroup variant="contained" sx={{ mt: 2 }}>
//             <Button type="submit" color="success">
//               Submit
//             </Button>
//             <Button color="error">Reset</Button>
//           </ButtonGroup>
//         </Box>

//         {/* Divider */}
//         <Divider sx={{ my: 3 }} />

//         {/* Accordion */}
//         <Accordion>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//             <Typography>More Info</Typography>
//           </AccordionSummary>
//           <AccordionDetails>
//             <Typography>
//               Our admission team will contact you after form submission.
//             </Typography>
//           </AccordionDetails>
//         </Accordion>

//         {/* Chip */}
//         <Chip label="New Admission" color="primary" sx={{ mt: 2 }} />

//         {/* Rating */}
//         <Box sx={{ mt: 2 }}>
//           <Typography>Rate our application process:</Typography>
//           <Rating
//             value={rating}
//             onChange={(e, newValue) => setRating(newValue)}
//           />
//         </Box>

//         {/* Linear Progress */}
//         <Box sx={{ mt: 3 }}>
//           <Typography variant="body2">Form Completion Status</Typography>
//           <LinearProgress variant="determinate" value={60} />
//         </Box>

//         {/* Pagination */}
//         <Box sx={{ mt: 3 }}>
//           <Pagination count={5} color="primary" />
//         </Box>

//         {/* Menu + Popover */}
//         <Box sx={{ mt: 3 }}>
//           <Button variant="outlined" onClick={handleMenuClick}>
//             Open Menu
//           </Button>
//           <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
//             <MenuItem onClick={handleMenuClose}>Option 1</MenuItem>
//             <MenuItem onClick={handleMenuClose}>Option 2</MenuItem>
//           </Menu>
//         </Box>
//       </Paper>

//       {/* Floating Action Button (FAB) */}
//       <Fab color="secondary" sx={{ position: "fixed", bottom: 16, right: 16 }}>
//         <AddIcon />
//       </Fab>

//       {/* Drawer */}
//       <Drawer anchor="left" open={false}>
//         <List>
//           <ListItem>
//             <ListItemText primary="Dashboard" />
//           </ListItem>
//           <ListItem>
//             <ListItemText primary="Admissions" />
//           </ListItem>
//         </List>
//       </Drawer>
//     </Container>
//   );
// }





import React, { useState } from "react";
import {
  Box,
  Container,
  TextField,
  Button,
  Tabs,
  Tab,
  Tooltip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Alert,
  Breadcrumbs,
  Link,
  ButtonGroup,
  Chip,
  Divider,
  Fab,
  LinearProgress,
  Menu,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
  Grid,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SaveIcon from "@mui/icons-material/Save";
import AddIcon from "@mui/icons-material/Add";
import MoreVertIcon from "@mui/icons-material/MoreVert";

export default function NewStudentForm() {
  const [tab, setTab] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    phone: "",
    course: "",
    year: "",
    address: "",
  });

  const handleTabChange = (_, value) => setTab(value);
  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  // ✅ Submit data to backend + MongoDB
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation
    if (!form.firstName || !form.email || !form.course) {
      setAlert({
        severity: "error",
        message: "Please fill required fields (First name, Email, Course).",
      });
      return;
    }

    setLoading(true);
    setAlert(null);

    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (data.success) {
        setAlert({
          severity: "success",
          message: "✅ Student registered successfully and saved to MongoDB!",
        });
        // Reset form
        setForm({
          firstName: "",
          lastName: "",
          email: "",
          dob: "",
          phone: "",
          course: "",
          year: "",
          address: "",
        });
      } else {
        setAlert({
          severity: "error",
          message: data.message || "Something went wrong. Try again.",
        });
      }
    } catch (error) {
      setAlert({
        severity: "error",
        message: "❌ Backend not responding. Check server connection.",
      });
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Breadcrumbs aria-label="breadcrumb">
          <Link underline="hover" color="inherit" href="/">
            Home
          </Link>
          <Link underline="hover" color="inherit" href="#">
            Admissions
          </Link>
          <Typography color="text.primary">New Student</Typography>
        </Breadcrumbs>

        <ButtonGroup variant="contained" aria-label="actions">
          <Button
            startIcon={<SaveIcon />}
            onClick={() =>
              setAlert({
                severity: "info",
                message: "Use the Submit button below to register.",
              })
            }
          >
            Quick Save
          </Button>
          <Button
            onClick={() =>
              setForm({
                firstName: "",
                lastName: "",
                email: "",
                dob: "",
                phone: "",
                course: "",
                year: "",
                address: "",
              })
            }
          >
            Reset
          </Button>
        </ButtonGroup>
      </Box>

      {alert && (
        <Alert severity={alert.severity} sx={{ mb: 2 }}>
          {alert.message}
        </Alert>
      )}

      <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 2 }}>
        <Tab label="Personal" />
        <Tab label="Academic" />
        <Tab label="Other" />
      </Tabs>

      {/* Personal Tab */}
      {tab === 0 && (
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="First Name"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Last Name"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Email"
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Date of Birth"
                name="dob"
                value={form.dob}
                onChange={handleChange}
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Address"
                name="address"
                value={form.address}
                onChange={handleChange}
                fullWidth
                multiline
                rows={3}
              />
            </Grid>
            <Grid item xs={12}>
              <Divider sx={{ my: 1 }} />
              <Tooltip title="Add guardian or emergency contact" arrow>
                <Button startIcon={<AddIcon />} variant="outlined" sx={{ mr: 1 }}>
                  Add Guardian
                </Button>
              </Tooltip>
              <Chip label="New Intake" sx={{ ml: 1 }} />
            </Grid>
            <Grid item xs={12}>
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  Emergency Contact (optional)
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField label="Guardian Name" fullWidth />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField label="Guardian Phone" fullWidth />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>
            <Grid item xs={12} sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                startIcon={<SaveIcon />}
              >
                {loading ? "Submitting..." : "Submit"}
              </Button>
            </Grid>
            <Grid item xs={12}>
              <LinearProgress sx={{ mt: 1, display: loading ? "block" : "none" }} />
            </Grid>
          </Grid>
        </Box>
      )}

      {/* Academic Tab */}
      {tab === 1 && (
        <Box sx={{ mt: 1 }}>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel id="course-label">Course</InputLabel>
            <Select
              labelId="course-label"
              label="Course"
              name="course"
              value={form.course}
              onChange={handleChange}
            >
              <MenuItem value="BTech">B.Tech</MenuItem>
              <MenuItem value="BSc">B.Sc</MenuItem>
              <MenuItem value="BA">B.A</MenuItem>
              <MenuItem value="BCom">B.Com</MenuItem>
            </Select>
            <FormHelperText>Choose student course</FormHelperText>
          </FormControl>

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel id="year-label">Year</InputLabel>
            <Select
              labelId="year-label"
              label="Year"
              name="year"
              value={form.year}
              onChange={handleChange}
            >
              <MenuItem value="1">1st Year</MenuItem>
              <MenuItem value="2">2nd Year</MenuItem>
              <MenuItem value="3">3rd Year</MenuItem>
              <MenuItem value="4">4th Year</MenuItem>
            </Select>
            <FormHelperText>Academic Year</FormHelperText>
          </FormControl>

          <Divider sx={{ my: 2 }} />
          <Typography variant="body2">Academic Documents</Typography>
          <Button variant="outlined" sx={{ mt: 1 }}>
            Upload Marksheet
          </Button>
        </Box>
      )}

      {/* Other Tab */}
      {tab === 2 && (
        <Box sx={{ mt: 1 }}>
          <Typography variant="h6">Miscellaneous</Typography>
          <Box sx={{ my: 1 }}>
            <Button onClick={handleMenuOpen} endIcon={<MoreVertIcon />}>
              Options
            </Button>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
              <MenuItem onClick={handleMenuClose}>Print</MenuItem>
              <MenuItem onClick={handleMenuClose}>Export</MenuItem>
              <MenuItem onClick={handleMenuClose}>Delete</MenuItem>
            </Menu>
          </Box>
          <Divider sx={{ my: 2 }} />
          <Typography variant="body2">Shortcuts</Typography>
          <Fab aria-label="add" sx={{ mt: 1 }}>
            <AddIcon />
          </Fab>
          <Box sx={{ mt: 2 }}>
            <Alert severity="info">You can edit fields later from student profile.</Alert>
          </Box>
        </Box>
      )}

      {/* Floating Add Button */}
      <Box sx={{ position: "fixed", right: 24, bottom: 24 }}>
        <Tooltip title="Add new student quickly">
          <Fab color="primary" aria-label="add" onClick={() => setTab(0)}>
            <AddIcon />
          </Fab>
        </Tooltip>
      </Box>
    </Container>
  );
}
