import  type { Patient } from "../types";
import PatientDetailItem from "./PatientDetailItem";
import { usePatientStore } from "../store/store";
import { toast } from 'react-toastify';


type PatientDetailProps = {
    patient: Patient
};

export default function PatientDetail({patient}: PatientDetailProps) {

    const deletePatient = usePatientStore((state) => state.deletePatient);
    const getPatientById = usePatientStore((state) => state.getPatientById);
    const handleClick = () => { 
        deletePatient(patient.id)
        toast.error('Paciente eliminado correctamente');
    }


  return (
    <div className="mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl">
       
        <PatientDetailItem label="ID" data={patient.id} />
        <PatientDetailItem label="Nombre" data={patient.name} />
        <PatientDetailItem label="Propietario" data={patient.caretaker} />
        <PatientDetailItem label="Email" data={patient.email} />
        {patient.weight !== undefined && <PatientDetailItem label="Peso" data={`${patient.weight} kg`} />}
        <PatientDetailItem label="Sexo" data={patient.gender} />
        <PatientDetailItem label="Fecha de Alta" data={patient.date.toString()} />
        <PatientDetailItem label="Síntomas" data={patient.symptoms} />
        <PatientDetailItem label="Edad" data={`${patient.age} años`} />
        {patient.phone && <PatientDetailItem label="Teléfono" data={patient.phone} />}


        <div className="flex flex-col lg:flex-row gap-3 justify-between mt-10">
            <button 
                type="button"
                className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg"
                onClick={() => getPatientById(patient.id)}
            >
                Editar
            </button>
            <button 
                type="button"
                className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg"
                onClick={handleClick}
            >
                Eliminar
            </button>
        </div>


        {/*  favor de agregar más campos según sea necesario */}
        {/*
                
        <PatientDetailItem label="Dirección" data={patient.address} />
        <PatientDetailItem label="Ciudad" data={patient.city} />
        <PatientDetailItem label="Estado" data={patient.state} />  
        <PatientDetailItem label="Código Postal" data={patient.zipCode} />
        <PatientDetailItem label="Teléfono" data={patient.phone} />
        
        
        <PatientDetailItem label="Fecha de Alta" data={patient.admissionDate} />
        <PatientDetailItem label="Fecha de Alta" data={patient.dischargeDate} />
        <PatientDetailItem label="Notas" data={patient.notes} />
        <PatientDetailItem label="Medicamentos" data={patient.medications} />
        <PatientDetailItem label="Alergias" data={patient.allergies} />
        <PatientDetailItem label="Vacunas" data={patient.vaccinations} />
        <PatientDetailItem label="Historial Médico" data={patient.medicalHistory} />
        <PatientDetailItem label="Contacto de Emergencia" data={patient.emergencyContact}          */}


        
    </div>
  )
}
