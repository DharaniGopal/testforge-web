import { useDispatch } from "react-redux";
import { loginUser } from "./store/slices/authSlice";

function App() {
  const dispatch: any = useDispatch();

  const handleLogin = () => {
    dispatch(
      loginUser({
        userId: "vedant-admin",
        password: "vedant123",
      })
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={handleLogin}>
        Test Login
      </button>
    </div>
  );
}

export default App;