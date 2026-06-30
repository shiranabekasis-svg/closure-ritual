import { useNavigate } from "react-router-dom";
import { useRitual } from "@/contexts/RitualContext";
import { useEffect } from "react";

// Index now redirects to the intro page
const Index = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    navigate("/intro", { replace: true });
  }, [navigate]);

  return null;
};

export default Index;
