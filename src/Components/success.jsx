import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ClearCart } from "../Slice/CartSlice";
import { useDispatch } from "react-redux";
function Success() {
  const navigate = useNavigate();
  const dispatch=useDispatch();
  useEffect(() => {
     dispatch(ClearCart());
    const timer = setTimeout(() => {
      navigate("/"); 
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1> Payment Successful</h1>
      <p>You will be redirected in 2 seconds...</p>
    </div>
  );
}

export default Success;