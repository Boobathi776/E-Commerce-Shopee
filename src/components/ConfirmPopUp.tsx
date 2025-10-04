import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Typography,
} from "@mui/material";

type ConfirmPopUpProps = {
  isOpen: boolean;
  setIsDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
  question: string;
  onConfirm: () => void;
};

const ConfirmPopUp = ({
  isOpen,
  setIsDialogOpen,
  question,
  onConfirm,
}: ConfirmPopUpProps) => {
  function handleClose(_: object, reason: "escapeKeyDown" | "backdropClick") {
    if (reason === "backdropClick" || reason === "escapeKeyDown") return;
    setIsDialogOpen(false);
  }

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      sx={{
        "& .MuiDialog-paper": {
          width: "400px",
          maxWidth: "400px",
          borderRadius: 3,
          p: 2,
        },
      }}
    >
      <DialogContent sx={{ textAlign: "center", pb: 1 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {question}
        </Typography>
      </DialogContent>

      <DialogActions
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          pb: 2,
        }}
      >
        <Button
          onClick={() => {
            onConfirm();
            setIsDialogOpen(false);
          }}
          variant="contained"
          color="error"
        >
          Yes
        </Button>
        <Button variant="contained" color="success" onClick={() => setIsDialogOpen(false)}>No</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmPopUp;
