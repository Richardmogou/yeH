import { ActionIcon, Button, TextInput } from '@mantine/core';
import { IconEdit, IconPlus, IconSearch, IconTrash } from '@tabler/icons-react';
import { FilterMatchMode } from 'primereact/api';
import { Column } from 'primereact/column'
import { DataTable, DataTableFilterMeta } from 'primereact/datatable'
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import React, { useEffect, useState } from 'react'
import { getPrescriptionsByPatientId } from '../../../service/AppointmentService';
import { useNavigate, useParams } from 'react-router';
import { formatDate } from '../../../utility/DateUtility';
import { Tag } from 'primereact/tag';

const Prescriptions = ({appointment}: any) => {
    const [data, setData]=useState<any[]>([]);
    const navigate=useNavigate();
    const {appointmentId} = useParams();
     const [filters, setFilters] = useState<DataTableFilterMeta>({
            global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        
           
        });
    
    const getSeverity = (status: string) => {
        switch (status) {
            case 'CANCELLED':
                return 'danger';

            case 'COMPLETED':
                return 'success';

            case 'SCHEDULED':
                return 'info';

            case 'negotiation':
                return 'warning';

            default: 
                return null;
        }
    };
     const actionBodyTemplate = (rowData:any) => {
            return <div className='flex gap-4'>
                <ActionIcon className='' onClick={()=> navigate("/doctor/appointments/"+ rowData.appointmentId)}>
                    <IconEdit size={10} stroke={1.5}/>
                </ActionIcon>
                 
            </div>
        };
    
     
    const [globalFilterValue, setGlobalFilterValue] = useState<string>('');
    const onGlobalFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                const value = e.target.value;
                let _filters:any = { ...filters };
        
                _filters['global'].value = value;
        
                setFilters(_filters);
                setGlobalFilterValue(value);
        };
    const renderHeader = () => {
        return (
            <div className="flex flex-wrap gap-2 justify-en items-center">
                    <TextInput leftSection={<IconSearch/>} fw={500}
                    value={globalFilterValue} 
                    onChange={onGlobalFilterChange} 
                    placeholder="Keyword Search" />
               
            </div>
        );
     };
     useEffect(()=>{
       console.log("we are here")
        getPrescriptionsByPatientId(appointment?.patientId).then((res)=>{
            console.log("Prescriptions Data:", res);
            setData(res);
        }).catch((err)=>{
            console.error("error fetching prescriptions:", err)
        })
       },[])
        
       const header= renderHeader()
    const filteredAppointments:any[]=[]
  return (
    <div>
        <DataTable header={header}  stripedRows value={data} size='small' paginator rows={10}
                 paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                 rowsPerPageOptions={[10, 25, 50]} dataKey="id" 
                 
                 filters={filters} filterDisplay="menu" globalFilterFields={['doctorName', 'reason', 'notes', 'status']}
                 emptyMessage="No appointments found." currentPageReportTemplate="{first} to {last} of {totalRecords} entries">
            <Column field="doctorName" header="Doctor" sortable  />        
            <Column field="prescriptionDate" header="Prescription Date" body={(rowData)=>formatDate(rowData.prescriptionDate)} sortable  /> 
            <Column field="medicine" header="medicine" sortable 
            body={(rowData)=>rowData.medicines?.length?? 0} />        
            <Column field="notes" header="Notes" sortable  style={{ minWidth: '8rem' }} />
             <Column field="status" header="Status" sortable filterMenuStyle={{ minWidth: '8rem' }} headerStyle={{ width: '8rem', textAlign:'center' }} body={actionBodyTemplate}   />
                        
        </DataTable>
        
    </div>
  )
}

export default Prescriptions