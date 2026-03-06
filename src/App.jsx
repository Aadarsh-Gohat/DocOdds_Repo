import { LineChart } from "recharts";
import Navbar from "./components/Navbar";
import PatientCard from "./components/PatientCard";
import Patients from "./components/Patients";
import Upper from "./components/Upper";
import OptimizedMedicalMonitor from "./components/VitalSignChart";
import Seperator from "./components/Seperator";

function App() {

  

  
  return (
    <>
      <div>
        <Navbar />
        <Upper/>
        <Seperator/>
        <OptimizedMedicalMonitor/>
        <Seperator/>
        <Patients />



        
      </div>
    </>
  );
}

export default App;
