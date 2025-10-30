import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams();

  return (
    <section style={{ padding: "2rem" }}>
      <h2>Product Detail</h2>
      <p>Showing details for product ID: {id}</p>
    </section>
  );
};

export default ProductDetail;