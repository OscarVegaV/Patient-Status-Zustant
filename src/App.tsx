import { ToastContainer } from 'react-toastify';
import PatientForm from "./components/PatientForm"
import PatientList from "./components/PatientList";
import Footer from './components/Footer';


function App() {

  return (
     <>
      <div className="container mx-auto mt-20">
        <h1 className="font-black text-5xl text-center md:w-2/3 md:mx-auto">
          Seguimento de Pacientes {''}
          <span className="text-indigo-700 font-bold">Veterinaria</span>
        </h1>

        <div className="mt-12 md:flex md:justify-center">
          <PatientForm />
          <PatientList />
        </div>

      </div>
      
      <ToastContainer />
      <Footer />
      
    </>
  )
}

export default App
