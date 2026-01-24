import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const params = useParams();

  return (
    <>
      <h1>Product Details!</h1>
      <p>{params.ProductId}</p>
      <p>
        <Link to=".." relative="path">Back</Link>
      </p>
    </>
  );
}
