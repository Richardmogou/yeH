import { ActionIcon, Button, Fieldset, MultiSelect, NumberInput, Select, Textarea, TextInput } from '@mantine/core'
import React, { useState } from 'react'
import { dosageFrquencies, symptoms, tests } from '../../../data/DropdownData'
import { IconTrash } from '@tabler/icons-react'
import { useForm } from '@mantine/form'
import { createAppointmentReport } from '../../../service/AppointmentService'
import { errorNotification, successNotification } from '../../../utility/NotificationUtil'
import { useDispatch } from 'react-redux'

type Medicine={
    name: string;
    medicineId?: number;
    dosage: string;
    frequency: string;
    duration: number;
    route: string;
    type:string;
    instructions:string;
    prescriptionId?: number;
}

const ApReport = ({appointment}: any) => {
    const dispatch= useDispatch();
    const [loading, setLoading]=useState(false);
    const form= useForm({
        initialValues:{
            symptoms:[],
            tests:[],
            diagnosis:'',
            referral:'',
            notes:'',
            prescription:{
                notes:'',
                medicines:[] as Medicine[]
            }
               
        },
        validate:{
            symptoms:(value)=>(value.length>0?null: 'Please select at least one symptom'),
            // tests: (value)=>(value.length>0? null:'Please select at least one test'),
            diagnosis:(value)=>(value.trim()?null: 'Diagnosis is required'),
            prescription:{
                medicines:{
                    name: value=>(value?.trim()?null : 'Medicine name is required'),
                    dosage: value=>(value?.trim()?null : 'Dosage is required'),
                    frequency: value=>(value ?null : 'Frequency is required'),
                    duration: value=>(value>0 ?null : 'Duration must be greater than 0'),

                    route: value=>(value ?null : 'Route is required'),
                    type: value=>(value ?null : 'Type is required'),
                    instructions: value=>(value?.trim()?null : 'Instruction are required'),
                }
            }
        }
    })
    const insertMedicine=()=>{
        form.insertListItem('prescription.medicines', {name:'', dosage:'', frequency:'', duration: 0, route:'', type:'', intructions:''})
    }
    const removeMedicine=(index: number)=>{
        form.removeListItem('prescription.medicines',index)
    }
    const handleSubmit=(values:typeof form.values)=>{
        
        let data={
            ...values,
            doctorId: appointment.doctorId,
            patientId: appointment.patientId,
            appointmentId: appointment.id,
            prescription:{
                ...values.prescription,
                doctorId: appointment.doctorId,
                patientId: appointment.patientId,
                appointmentId: appointment.id,
            }
        }
        console.log('Form Submitted with values:', data);
        setLoading(true);
        createAppointmentReport(data).then(
            (res)=>{
                successNotification('Report created successfully', )
                console.log('Report create successfully:', res);
                form.reset();
            }
        ).catch((err)=>{
            errorNotification(err?.response?.data?.errorMessage || "Failed to create report")
            console.error("error creating report:", err);
        }).finally(()=>{
            setLoading(false);
        })
    }
  return (
     <form onSubmit={form.onSubmit(handleSubmit)} className='grid gap-5'>
            <Fieldset className='grid gap-4 grid-cols-2' legend={<span className='text-lg font-medium text-primary-500'>Personal information</span>} radius={'md'}>
                <MultiSelect {...form.getInputProps("symptoms")}
                    className='col-span-2'
                    withAsterisk
                    label="Symptoms"
                    placeholder='Pick symptoms'
                    data={symptoms} />
                <MultiSelect {...form.getInputProps("tests")}
                    withAsterisk className='col-span-2'
                    label="Tests"
                    placeholder='Pick tests'
                    data={tests} />
                <TextInput {...form.getInputProps("diagnosis")}
                    label='Diagnosis' placeholder='Enter diagnosis' withAsterisk />
                <TextInput {...form.getInputProps("referral")}
                    label='Referral' placeholder='Enter referral details' withAsterisk />
                <Textarea {...form.getInputProps("notes")}
                    label='Notes' className='col-span-2' placeholder='Enter any additional notes' withAsterisk />
            </Fieldset>

            <Fieldset className='grid gap-5' legend={<span className='text-lg font-medium text-primary-500'>Prescriptions</span>} radius={'md'}>
                <Textarea {...form.getInputProps("prescription.notes")}
                    label='Notes' className='col-span-2' placeholder='Enter any additional notes' />
                {
                    form.values.prescription.medicines.map((medicine: Medicine, index: number) => (
                        <Fieldset key={index} legend={<div className="flex items-center gap-5">
                            <h1 className='text-xl font-medium'>Medicine {index + 1}</h1>
                            <ActionIcon onClick={() => removeMedicine(index)} variant='filled' color='red' size={'md'} className='mb-2'>
                                <IconTrash />
                            </ActionIcon>
                        </div>} radius={'md'} className='grid col-span-2 gap-4 grid-cols-2'>
                            <TextInput {...form.getInputProps(`prescription.medicines.${index}.name`)}
                                label='Medicine' placeholder='Enter medicine name' withAsterisk />
                            <TextInput {...form.getInputProps(`prescription.medicines.${index}.dosage`)}
                                label="Dosage" placeholder='Select dosage' withAsterisk />
                            <Select {...form.getInputProps(`prescription.medicines.${index}.frequency`)}
                                label="Frequency" placeholder='Enter frequency' withAsterisk data={dosageFrquencies} />
                            <NumberInput {...form.getInputProps(`prescription.medicines.${index}.duration`)}
                                label='Duration (days)' placeholder='Enter duration in days' withAsterisk />
                            <Select {...form.getInputProps(`prescription.medicines.${index}.route`)}
                                label="Route" placeholder='Select route' withAsterisk data={["Oral", "Intravenous", "Topical", "Inhalation"]} />
                            <Select {...form.getInputProps(`prescription.medicines.${index}.type`)}
                                label="Type" placeholder='Select type' withAsterisk data={["Tablet", "Syrup", "Injection", "Capsule", "Ointment"]} />
                            <TextInput {...form.getInputProps(`prescription.medicines.${index}.instructions`)}
                                label='Instructions' className='col-span-2' placeholder='Enter instructions' withAsterisk />
                        </Fieldset>
                    ))}
                <Button onClick={insertMedicine} variant="outline" color='primary' className='col-span-2'>Add medicine</Button>
            </Fieldset>
            <div className='flex items-center gap-4 justify-end'>
                <Button loading={loading} type='submit' className='w-full' variant='filled' color='primary'>Submit Report</Button>
                <Button loading={loading} variant='filled' color='red'>Cancel</Button>
            </div>
        </form>
  )
}

export default ApReport

//  private Long id;
//     private Long patientId;
//     private Long doctorId;
//     private Long appointmentId;
//     private List<String> symptoms;
//     private String diagnosis;
//     private List<String> tests;
//     private String notes;
//     private String referral;
//     private PrescriptionDto prescription;
//     private LocalDate followUpDate;
//     private LocalDateTime createAt;
