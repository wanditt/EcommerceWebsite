const { myquery } = require("../config/db");

// Create new address
exports.createAddress = async (addressData) => {
  const sql = `
    INSERT INTO addresses (
      order_id, first_name, last_name, phone, email,
      address, address_2, city, state, zip_code, shipping_option
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const params = [
    addressData.order_id,
    addressData.first_name,
    addressData.last_name,
    addressData.phone,
    addressData.email,
    addressData.address,
    addressData.address_2,
    addressData.city,
    addressData.state,
    addressData.zip_code,
    addressData.shipping_option,
  ];
  const result = await myquery(sql, params);
  return { message: "Address created successfully", id: result.insertId };
};

// Get all addresses
exports.getAllAddresses = async () => {
  const sql = "SELECT * FROM addresses";
  return await myquery(sql);
};

// Get address by ID
exports.getAddressById = async (id) => {
  const sql = "SELECT * FROM addresses WHERE address_id = ?";
  const rows = await myquery(sql, [id]);
  return rows[0];
};

// Update address
exports.updateAddress = async (id, data) => {
  const sql = `
    UPDATE addresses 
    SET order_id=?, first_name=?, last_name=?, phone=?, email=?,
        address=?, address_2=?, city=?, state=?, zip_code=?, shipping_option=?
    WHERE address_id=?
  `;
  const params = [
    data.order_id,
    data.first_name,
    data.last_name,
    data.phone,
    data.email,
    data.address,
    data.address_2,
    data.city,
    data.state,
    data.zip_code,
    data.shipping_option,
    id,
  ];
  await myquery(sql, params);
  return { message: "Address updated successfully" };
};

// Delete address
exports.deleteAddress = async (id) => {
  const sql = "DELETE FROM addresses WHERE address_id = ?";
  await myquery(sql, [id]);
  return { message: "Address deleted successfully" };
};