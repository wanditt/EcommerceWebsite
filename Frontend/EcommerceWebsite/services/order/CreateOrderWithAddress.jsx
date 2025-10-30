// ========================= CreateOrderWithAddress.jsx =========================
import React, { useState } from "react";
import { Form, Button, Container, Alert, Spinner } from "react-bootstrap";
import getAuth from "../../utils/Auth";
import { createOrderWithAddress } from "../order.service";
import "bootstrap/dist/css/bootstrap.min.css";

const CreateOrderWithAddress = () => {
  const [formData, setFormData] = useState({
    delivery_date: "",
    habesha_cookies_quantity: 0,
    baklava_quantity: 0,
    almunium_phoil_quantity: 0,
    packaging_type: "small",
    special_instructions: "",
    total_price: 0,
    // Address info
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    address: "",
    address_2: "",
    city: "",
    state: "",
    zip_code: "",
    shipping_option: "",
  });

  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const user = getAuth();

  // ================= Handle Input Change =================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ================= Handle Submit =================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    // if (!user.user_id || !user.token) {
    //   setMessage({ type: "danger", text: "You must be logged in to place an order." });
    //   return;
    // }

    const orderData = {
      user_id: user.user_id,
      delivery_date: formData.delivery_date,
      habesha_cookies_quantity: parseInt(formData.habesha_cookies_quantity),
      baklava_quantity: parseInt(formData.baklava_quantity),
      almunium_phoil_quantity: parseInt(formData.almunium_phoil_quantity),
      packaging_type: formData.packaging_type,
      special_instructions: formData.special_instructions,
      total_price: parseFloat(formData.total_price),
      address: {
        first_name: formData.first_name,
        last_name: formData.last_name,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
        address_2: formData.address_2,
        city: formData.city,
        state: formData.state,
        zip_code: formData.zip_code,
        shipping_option: formData.shipping_option,
      },
    };

    try {
      setLoading(true);
      const response = await createOrderWithAddress(orderData, user.token);
      setMessage({ type: "success", text: "✅ Order created successfully!" });
      console.log("Order response:", response);
    } catch (error) {
      console.error("❌ Error creating order with address:", error);
      setMessage({ type: "danger", text: error.message || "Failed to create order." });
    } finally {
      setLoading(false);
    }
  };

  // ================= UI =================
  return (
    <Container className="my-5 p-4 border rounded shadow-sm" style={{ maxWidth: "700px" }}>
      <h3 className="text-center mb-4 text-primary">Create Order with Address</h3>

      {message.text && (
        <Alert variant={message.type} dismissible onClose={() => setMessage({ type: "", text: "" })}>
          {message.text}
        </Alert>
      )}

      <Form onSubmit={handleSubmit}>
        <h5>🛒 Order Details</h5>
        <Form.Group className="mb-3">
          <Form.Label>Delivery Date</Form.Label>
          <Form.Control type="date" name="delivery_date" value={formData.delivery_date} onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Habesha Cookies Quantity</Form.Label>
          <Form.Control type="number" name="habesha_cookies_quantity" value={formData.habesha_cookies_quantity} onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Baklava Quantity</Form.Label>
          <Form.Control type="number" name="baklava_quantity" value={formData.baklava_quantity} onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Aluminum Foil Quantity</Form.Label>
          <Form.Control type="number" name="almunium_phoil_quantity" value={formData.almunium_phoil_quantity} onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Packaging Type</Form.Label>
          <Form.Select name="packaging_type" value={formData.packaging_type} onChange={handleChange}>
            <option value="small">Small</option>
            <option value="large">Large</option>
            <option value="small and large">Small and Large</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Special Instructions</Form.Label>
          <Form.Control as="textarea" rows={3} name="special_instructions" value={formData.special_instructions} onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Total Price</Form.Label>
          <Form.Control type="number" name="total_price" value={formData.total_price} onChange={handleChange} step="0.01" required />
        </Form.Group>

        <hr />
        <h5>📦 Shipping Address</h5>

        {["first_name", "last_name", "phone", "email", "address", "city", "state", "zip_code"].map((field) => (
          <Form.Group className="mb-3" key={field}>
            <Form.Label>{field.replace("_", " ").toUpperCase()}</Form.Label>
            <Form.Control name={field} value={formData[field]} onChange={handleChange} required />
          </Form.Group>
        ))}

        <Form.Group className="mb-3">
          <Form.Label>Address 2 (optional)</Form.Label>
          <Form.Control name="address_2" value={formData.address_2} onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Shipping Option</Form.Label>
          <Form.Control name="shipping_option" value={formData.shipping_option} onChange={handleChange} />
        </Form.Group>

        <div className="text-center">
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? <Spinner animation="border" size="sm" /> : "Place Order"}
          </Button>
        </div>
      </Form>
    </Container>
  );
};

export default CreateOrderWithAddress;