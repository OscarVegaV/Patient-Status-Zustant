export type Patient = {
    id: string
    name: string
    caretaker: string
    date: Date
    email: string
    symptoms: string
    weight: number
    gender: string
    age: number
    phone?: string
    
}

export type DraftPatient = Omit<Patient, 'id'>
