import { useState } from "react";
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  TextField,
  Divider
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import axios from "axios";

function OrderStepper({ product, token, onCancel }) {
  const steps = ["Details", "Review", "Confirmation"];
  const [activeStep, setActiveStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [orderForm, setOrderForm] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    address: ""
  });

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleInputChange = (e) => {
    setOrderForm({ ...orderForm, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await axios.post(
        "http://localhost:5000/api/orders",
        {
          productId: product.id,
          productName: product.name,
          price: product.price,
          ...orderForm
        },
        { headers: { Authorization: token } }
      );

      handleNext();
      setTimeout(onCancel, 2000);
    } catch {
      alert("Failed to place order");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box width="100%">
      {/* Title */}
      <Typography variant="h5" fontWeight="bold" align="center" mb={3}>
        Buy {product.name}
      </Typography>

      {/* Stepper */}
      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* STEP 1 – DETAILS */}
      {activeStep === 0 && (
        <Box>
          <Typography variant="subtitle1" mb={2}>
            Enter your delivery details
          </Typography>

          <TextField
            fullWidth
            label="First Name"
            name="firstName"
            onChange={handleInputChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Last Name"
            name="lastName"
            onChange={handleInputChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Mobile"
            name="mobile"
            onChange={handleInputChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Email"
            name="email"
            onChange={handleInputChange}
            margin="normal"
          />

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Address"
            name="address"
            onChange={handleInputChange}
            margin="normal"
          />
        </Box>
      )}

      {/* STEP 2 – REVIEW */}
      {activeStep === 1 && (
        <Box>
          <Typography variant="subtitle1" mb={2}>
            Review your order
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <Typography fontWeight="bold">Product</Typography>
          <Typography mb={1}>{product.name}</Typography>

          <Typography fontWeight="bold">Price</Typography>
          <Typography mb={1}>{product.price}</Typography>

          <Typography fontWeight="bold">Name</Typography>
          <Typography mb={1}>
            {orderForm.firstName} {orderForm.lastName}
          </Typography>

          <Typography fontWeight="bold">Mobile</Typography>
          <Typography mb={1}>{orderForm.mobile}</Typography>

          <Typography fontWeight="bold">Email</Typography>
          <Typography mb={1}>{orderForm.email}</Typography>

          <Typography fontWeight="bold">Address</Typography>
          <Typography>{orderForm.address}</Typography>
        </Box>
      )}

      {/* STEP 3 – CONFIRMATION */}
      {activeStep === 2 && (
        <Box textAlign="center" py={4}>
          <CheckCircleOutlineIcon sx={{ fontSize: 80, color: "green" }} />
          <Typography variant="h6" mt={2}>
            Order placed successfully
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Closing shortly…
          </Typography>
        </Box>
      )}

      {/* ACTION BUTTONS */}
      {activeStep < 2 && (
        <Box display="flex" justifyContent="space-between" mt={4}>
          <Button onClick={onCancel} color="inherit">
            Cancel
          </Button>

          <Box>
            {activeStep > 0 && (
              <Button onClick={handleBack} sx={{ mr: 1 }}>
                Back
              </Button>
            )}

            {activeStep === 0 && (
              <Button variant="contained" onClick={handleNext}>
                Continue
              </Button>
            )}

            {activeStep === 1 && (
              <Button
                variant="contained"
                color="success"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Placing Order..." : "Place Order"}
              </Button>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
}

export default OrderStepper;
