import { useForm } from "react-hook-form"
import { toast } from "react-toastify"
import Error from "./Error"
import type { DraftPatient } from "../types"
import { usePatientStore } from "../store/store"
import { useEffect } from "react"

export default function PatientForm() {

	const addPatient = usePatientStore(state => state.addPatient)
	const activeId = usePatientStore(state => state.activeId)
	const patients = usePatientStore(state => state.patients)
	const updatePatient = usePatientStore(state => state.updatePatient)
	
	const { register, handleSubmit, setValue, formState: { errors }, reset }  = useForm<DraftPatient>()

	useEffect(() => {

		if(activeId) {

			const activePatient = patients.filter( patient => patient.id === activeId)[0]

			setValue('name', activePatient.name)
			setValue('caretaker', activePatient.caretaker)
			setValue('email', activePatient.email)
			setValue('date', activePatient.date)
			setValue('age', activePatient.age)
			setValue('weight', activePatient.weight)
			setValue('gender', activePatient.gender)
			setValue('symptoms', activePatient.symptoms)
			setValue('phone', activePatient.phone || '' )
			
		}
	}, [activeId])
	
	
	const registerPatient = (data: DraftPatient) => {

		if(activeId) {
			updatePatient(data)
			toast.success('Paciente actualizado correctamente')
		} else {
			addPatient(data)
			toast.success('Paciente agregado correctamente')
		}

		reset()
	}
	
  
  return (
    <div className="md:w-1/2 lg:w-2/5 mx-5">
        <h2 className="font-black text-3xl text-center">Seguimiento Pacientes</h2>

        <p className="text-lg mt-5 text-center mb-10">
            Añade Pacientes y {''}
            <span className="text-indigo-600 font-bold">Administralos</span>
        </p>

        <form 
            className="bg-white shadow-md rounded-lg py-10 px-5 mb-10"
            noValidate
            onSubmit={handleSubmit(registerPatient)}
        >
							{/* NAME */}
              <div className="mb-5">
                  <label htmlFor="name" className="text-sm uppercase font-bold">
                      Paciente 
                  </label>
                  <input  
                      id="name"
                      className="w-full p-3  border border-gray-100"  
                      type="text" 
                      placeholder="Nombre del Paciente" 
                        {...register('name', { 
                            required: 'El nombre es obligatorio',
                            maxLength: { 
                                value: 20, 
                                message: 'máximo 20 caracteres'
                            }
                        })}
                  />

									{errors.name && 
											<Error>
													{errors.name?.message}
											</Error>
									}

              </div>

							{/* CARETAKER */}
              <div className="mb-5">
                <label htmlFor="caretaker" className="text-sm uppercase font-bold">
                    Propietario 
                </label>
                <input  
									id="caretaker"
									className="w-full p-3  border border-gray-100"  
									type="text" 
									placeholder="Nombre del Propietario" 
									{...register('caretaker', { 
													required: 'El Propietario es obligatorio',
													maxLength: { 
													value: 20, 
													message: 'máximo 20 caracteres'
											}
									})}
                />

								{errors.caretaker && 
										<Error>
												{errors.caretaker?.message}
										</Error>
								}

              </div>

							{/* PHONE */}
							<div className="mb-5">
								<label htmlFor="phone" className="text-sm uppercase font-bold">
										Teléfono
								</label>
								<input  
										id="phone"
										className="w-full p-3  border border-gray-100"  
										type="tel" 
										placeholder="Teléfono de Contacto" 
										{...register("phone", {
											required: "El Teléfono es Obligatorio",
											pattern: {
												value: /^\+?[1-9]\d{1,14}$/,
												message: 'Teléfono No Válido'
											}
									})}
								/>

								{errors.phone && 
										<Error>
												{errors.phone?.message}
										</Error>
								}
							</div>


							{/* EMAIL */}
							<div className="mb-5">
								<label htmlFor="email" className="text-sm uppercase font-bold">
										Email 
								</label>
								<input  
										id="email"
										className="w-full p-3  border border-gray-100"  
										type="email" 
										placeholder="Email de Registro" 
										{...register("email", {
										required: "El Email es Obligatorio",
										pattern: {
											value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
											message: 'Email No Válido'
										}
									})}
								/>

								{errors.email && 
										<Error>
												{errors.email?.message}
										</Error>
								}
							</div>

							{/* DATE */}
							<div className="mb-5">
								<label htmlFor="date" className="text-sm uppercase font-bold">
										Fecha Alta 
								</label>
								<input  
										id="date"
										className="w-full p-3  border border-gray-100"  
										type="date"
										{...register('date', { 
												required: 'La fecha es obligatoria',
											}
										)}

								/>
									{errors.date && 
											<Error>
													{errors.date?.message}
											</Error>
									}
							</div>

							{/* AGE */}
							<div className="mb-5">
								<label htmlFor="age" className="text-sm uppercase font-bold">
										Edad	
								</label>
								<input
											id="age"
											className="w-full p-3  border border-gray-100"
											type="number"
											placeholder="Edad del paciente"
											{...register('age', { 
													required: 'La edad es obligatoria',
													valueAsNumber: true,
													min: {
														value: 0,
														message: 'La edad debe ser mayor a 0'
													}
									})}
                />
								{errors.age && 
										<Error>
												{errors.age?.message}
										</Error>
								}
							</div>

							{/* wEIGHT */	}
							<div className="mb-5">
								<label htmlFor="weight" className="text-sm uppercase font-bold">
										Peso (kg) 
								</label>
								<input
											id="weight"
											className="w-full p-3  border border-gray-100"
											type="number"
											placeholder="Peso del paciente en kg"
											{...register('weight', { 
													required: 'El peso es obligatorio',
													valueAsNumber: true,
													min: {
														value: 1,
														message: 'El peso debe ser mayor a 0'
													}
									})}
                />
								{errors.weight && 
										<Error>
												{errors.weight?.message}
										</Error>
								}
							</div>


							{/* gender */	}
							<div className="mb-5">
								<label htmlFor="gender" className="text-sm uppercase font-bold">
										Género 
								</label>
								<select id="gender" className="w-full p-3  border border-gray-100" {...register('gender', {
									required: 'El género es obligatorio'
								})}>
									<option value="">-- Seleccione --</option>
									<option value="Macho">Macho</option>
									<option value="Hembra">Hembra</option>
								</select>
								{errors.gender &&
									<Error>
										{errors.gender?.message}
									</Error>
								}
							</div>


							{/* SYMPTOMS */}
							<div className="mb-5">
									<label htmlFor="symptoms" className="text-sm uppercase font-bold">
									Síntomas 
									</label>
									<textarea  
											id="symptoms"
											className="w-full p-3  border border-gray-100"  
											placeholder="Síntomas del paciente" 
											{...register('symptoms', { 
													required: 'Los síntomas son obligatorios',
													maxLength: { 
													value: 300, 
													message: 'máximo 20 caracteres'
											}
									})}
                ></textarea>
								{errors.symptoms && 
										<Error>
												{errors.symptoms?.message}
										</Error>
								}
							</div>



            <input
                type="submit"
                className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors"
                value='Guardar Paciente'
            />
        </form> 
    </div>
  )
}