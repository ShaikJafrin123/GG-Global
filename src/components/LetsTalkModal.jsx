import { createContext, useContext, useState } from 'react';
import {
  Alert,
  Button,
  Dialog,
  DialogContent,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { SERVICE_INTEREST_OPTIONS } from '../data/siteData';

const INITIAL_FORM = {
  fullName: '',
  workEmail: '',
  companyName: '',
  phoneNumber: '',
  serviceInterest: '',
  message: '',
};

const LetsTalkContext = createContext({
  openLetsTalk: () => {},
  closeLetsTalk: () => {},
});

export function useLetsTalk() {
  return useContext(LetsTalkContext);
}

export function LetsTalkProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const openLetsTalk = () => {
    setSubmitted(false);
    setOpen(true);
  };

  const closeLetsTalk = () => {
    setOpen(false);
  };

  const handleChange = (field) => (event) => {
    setSubmitted(false);
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <LetsTalkContext.Provider value={{ openLetsTalk, closeLetsTalk }}>
      {children}

      <Dialog
        open={open}
        onClose={closeLetsTalk}
        fullWidth
        maxWidth="md"
        aria-labelledby="lets-talk-dialog-title"
        slotProps={{
          backdrop: {
            sx: {
              backgroundColor: 'rgba(10, 26, 51, 0.6)',
              backdropFilter: 'blur(4px)',
            },
          },
        }}
        PaperProps={{
          'data-lenis-prevent': true,
          sx: {
            borderRadius: { xs: '20px', sm: '24px' },
            border: '1px solid #E4E7EC',
            boxShadow:
              '0 12px 32px rgba(10, 26, 51, 0.16), 0 32px 64px -16px rgba(10, 26, 51, 0.28)',
            m: { xs: 2, sm: 3 },
            maxHeight: 'calc(100vh - 32px)',
          },
        }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-5 sm:px-9 sm:py-6">
          <div>
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-accent">
              LET&apos;S TALK
            </p>
            <h2
              id="lets-talk-dialog-title"
              className="mt-1.5 font-display text-2xl font-extrabold tracking-[-0.025em] text-navy sm:text-[1.85rem]"
            >
              Talk to GG Global.
            </h2>
          </div>
          <IconButton
            aria-label="Close Let's Talk form"
            onClick={closeLetsTalk}
            size="small"
            sx={{
              color: '#475467',
              mt: 0.5,
              '&:hover': {
                backgroundColor: 'rgba(10, 26, 51, 0.06)',
                color: '#0A1A33',
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </div>

        <DialogContent
          data-lenis-prevent
          sx={{ px: { xs: 3, sm: 4.5 }, py: { xs: 3, sm: 4 } }}
        >
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <TextField
                label="Full Name"
                type="text"
                required
                fullWidth
                value={form.fullName}
                onChange={handleChange('fullName')}
              />
              <TextField
                label="Work Email"
                type="email"
                required
                fullWidth
                value={form.workEmail}
                onChange={handleChange('workEmail')}
              />
              <TextField
                label="Company Name"
                type="text"
                fullWidth
                value={form.companyName}
                onChange={handleChange('companyName')}
              />
              <TextField
                label="Phone Number"
                type="tel"
                fullWidth
                value={form.phoneNumber}
                onChange={handleChange('phoneNumber')}
              />
            </div>

            <div className="mt-5">
              <FormControl fullWidth>
                <InputLabel id="lets-talk-service-interest-label">
                  Service Interest
                </InputLabel>
                <Select
                  labelId="lets-talk-service-interest-label"
                  label="Service Interest"
                  value={form.serviceInterest}
                  onChange={handleChange('serviceInterest')}
                >
                  {SERVICE_INTEREST_OPTIONS.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>

            <div className="mt-5">
              <TextField
                label="Message"
                multiline
                rows={4}
                required
                fullWidth
                value={form.message}
                onChange={handleChange('message')}
              />
            </div>

            {submitted && (
              <Alert severity="success" sx={{ mt: 3, borderRadius: '12px' }}>
                Thank you. Your enquiry has been recorded locally for this
                preview — in production, it routes directly to a domain lead.
              </Alert>
            )}

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted">
                Submissions are stored securely and handled with confidentiality.
              </p>
              <Button
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: '#2563EB',
                  color: '#FFFFFF',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  px: '28px',
                  py: '12px',
                  borderRadius: '999px',
                  flexShrink: 0,
                  '&:hover': {
                    backgroundColor: '#1D4ED8',
                  },
                }}
              >
                Submit Enquiry
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </LetsTalkContext.Provider>
  );
}
