





import React, { useState, useEffect } from 'react';
import { FilterMatchMode, FilterOperator } from 'primereact/api';
import { DataTable, DataTableFilterMeta } from 'primereact/datatable';
import { Column, ColumnFilterElementTemplateOptions } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { Dropdown, DropdownChangeEvent } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';

import { ActionIcon, Button, LoadingOverlay, Modal, SegmentedControl, Select, Text, Textarea } from '@mantine/core';
import { ProgressBar } from 'primereact/progressbar';
import { Calendar } from 'primereact/calendar';
import { MultiSelect, MultiSelectChangeEvent } from 'primereact/multiselect';
import { Slider, SliderChangeEvent } from 'primereact/slider';
import { Tag } from 'primereact/tag';
import { TextInput } from '@mantine/core';
import { IconEdit, IconPlus, IconSearch, IconTrash } from '@tabler/icons-react';
import { useDisclosure } from '@mantine/hooks';
import { DateTimePicker } from '@mantine/dates';
import { useForm } from '@mantine/form';
import { getDoctorDropdown } from '../../../service/DoctorProfileService';
import { appointmentReasons } from '../../../data/DropdownData';
import { cancelAppointment, getAppointmentsByPatient, scheduledAppointment } from '../../../service/AppointmentService';
import { error } from 'console';
import { errorNotification, successNotification } from '../../../utility/NotificationUtil';
import { useSelector } from 'react-redux';
import { formatDateWithTime } from '../../../utility/DateUtility';
import { modals } from '@mantine/modals';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import { Toolbar } from 'primereact/toolbar';
import { tab } from '@testing-library/user-event/dist/tab';

interface Country {
  name: string;
  code: string;
}

interface Representative {
  name: string;
  image: string;
}

interface Customer {
  id: number;
  name: string;
  country: Country;
  company: string;
  date: string | Date;
  status: string;
  verified: boolean;
  activity: number;
  representative: Representative;
  balance: number;
}

const Appointment = () => {
    const [opened, {open, close}]=useDisclosure(false);
    const [loading, setLoading]=useState<boolean>(false);
    const [tab, setTab]=useState<string>('Today');
    const [doctors, setDoctors]=useState<any[]>([]);
    const [appointments, setAppointmens]=useState<any[]>([])
    const user= useSelector((state:any)=> state.user);
    const patientId=user.profileId;
    const [selectedCustomers, setSelectedCustomers] = useState<Customer[]>([]);
    const [filters, setFilters] = useState<DataTableFilterMeta>({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        doctorName: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        reason: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        notes: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        status: { value: null, matchMode: FilterMatchMode.IN },
       
    });
    const [globalFilterValue, setGlobalFilterValue] = useState<string>('');
    const [representatives] = useState<Representative[]>([
        { name: 'Amy Elsner', image: 'amyelsner.png' },
        { name: 'Anna Fali', image: 'annafali.png' },
        { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
        { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
        { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
        { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
        { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
        { name: 'Onyama Limba', image: 'onyamalimba.png' },
        { name: 'Stephen Shaw', image: 'stephenshaw.png' },
        { name: 'XuXue Feng', image: 'xuxuefeng.png' }
    ]);
    const [statuses] = useState<string[]>(['unqualified', 'qualified', 'new', 'negotiation', 'renewal']);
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
    []
    useEffect(() => {

    fetchData();


  getDoctorDropdown().then((data)=>{
    console.log(data);
    setDoctors(data.map((doctor: any)=>({
       
       value: "" + doctor.id,
      label: doctor.name,
    })));
     console.log("Doctors loaded:", doctors);
  }).catch((error)=>{
    console.error("error fetching doctors:", error)
  })
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const fetchData=()=>{
         getAppointmentsByPatient(user.profileId).then((data)=>{
        console.log(data);
        setAppointmens(getCustomers(data));
    }).catch((error)=>{
        console.error("Error fetching appointments:", error);
    });
    }
    const getCustomers = (data: Customer[]) => {
        return [...(data || [])].map((d) => {
            d.date = new Date(d.date);

            return d;
        });
    };

    const formatDate = (value: string | Date) => {
        return new Date(value).toLocaleDateString('en-US', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

  
    const onGlobalFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        let _filters:any = { ...filters };

        _filters['global'].value = value;

        setFilters(_filters);
        setGlobalFilterValue(value);
    };

    const form = useForm({
      initialValues:{
        doctorId:'',
        patientId:patientId,
        appointmentTime: new Date(),
        reason:'',
        notes:'',
      },
      validate:{
        doctorId: (value)=> !value? 'Doctor is required': undefined,
         appointmentTime: (value)=> !value? 'appointment time is required': undefined,
          reason: (value)=> !value? 'reason is required': undefined,
           notes: (value)=> !value? 'additional note  are required': undefined,
      },
      
      
    });
    const renderHeader = () => {
        return (
            <div className="flex flex-wrap gap-2 justify-between items-center">
             <Button leftSection={<IconPlus/>} onClick={open} variant="filled">Schedule Appointment</Button>
                <IconField iconPosition="left">
                    <InputIcon className="pi pi-search" />
                    <TextInput value={globalFilterValue} onChange={onGlobalFilterChange} placeholder="Keyword Search" />
                </IconField>
            </div>
        );
    };

    const statusBodyTemplate = (rowData: Customer) => {
        return <Tag value={rowData.status} severity={getSeverity(rowData.status)} />;
    };


    
   const handleDelete = (rowData: any) => {
        modals.openConfirmModal({
            title: <span className='text-xl font-serif font-semibold'>Are you sure?</span>,
            centered: true,
            children: (
                <Text>
                    Are you sure you want to delete the appointment with ID: {rowData.id}? action cannot be undone
                </Text>
            ),
            labels: { confirm: 'Confirm', cancel: 'Cancel' }, 
            onCancel: () => {
                console.log('Cancel')
            },
            onConfirm: () => {

                cancelAppointment(rowData.id).then(()=>{
                    successNotification("Appointment cancelled successfully");
                    setAppointmens(appointments.map((appointment)=>appointment.id !== rowData.id ? {...appointment, status: "CANCELLED"} : appointment));

                }).catch((error)=>{
                    errorNotification(error.response?.data?.errorMessage || "Failed to cancel appointment");
                })
                
            },
        });
    };


    const actionBodyTemplate = (rowData:any) => {
        return <div className='flex gap-4'>
            <ActionIcon className=''>
                <IconEdit size={10} stroke={1.5}/>
            </ActionIcon>
              <ActionIcon color='red'onClick={()=>handleDelete(rowData)}>
                <IconTrash size={10} stroke={1.5}/>
            </ActionIcon>
        </div>
    };

    const header = renderHeader();
    const handleSubmit=(values:any)=>{
      console.log("appointment scheduled with values:", values);
      setLoading(true);
      scheduledAppointment(values).then((data)=>{
        close();
    
        form.reset();
        fetchData();
        successNotification("Appointment scheduled successfully");
      }).catch((error)=>{
        errorNotification(error.response?.data?.errorMessage|| "Failed to schedule appointment");
      }).finally(()=>{
        setLoading(false);
      })
   
    }
    const timeTemplate = (rowData: any) => {
    const formattedTime = formatDateWithTime(rowData.appointmentTime);
    return (
        <span className=''>
            {formattedTime}
        </span>
    );
    };
    const leftToolbarTemplate = () => {
        return (
            
             <Button leftSection={<IconPlus/>} onClick={open} variant="filled">Schedule Appointment</Button>
               
           
        );
    };

    const rightToolbarTemplate = () => {
        return <TextInput leftSection={<IconSearch/>} fw={500} value={globalFilterValue} onChange={onGlobalFilterChange} placeholder="Keyword Search" />;
    };
    const centerToolbarTemplate=()=>{
        return <SegmentedControl
        value={tab}
        variant='filled'
        color={tab==="Today"? "blue": tab==="Upcoming"? "green" : "red"}
        onChange={setTab}
        data={[
            "Today",
            "Upcoming",
            "Past"
        ]} />   
    }
    const filteredAppointments= appointments.filter((appointment)=>{
        const appointmentDate=new Date(appointment.appointmentTime);
        const today = new Date();
        today.setHours(0,0,0,0)
        const appointmentDay = new Date(appointmentDate);
        appointmentDate.setHours(0,0,0,0)
        if(tab==="Today"){
            return appointmentDate.getTime()==today.getTime();
        }else if(tab==="Upcomming"){
            return appointmentDate.getTime()>today.getTime();
        }else if(tab==="Past"){
            return appointmentDate.getTime()<today.getTime();
        }
        return true;
    })

    return (
        <div className="card">
            <Toolbar className="mb-4" start={leftToolbarTemplate} center={centerToolbarTemplate} end={rightToolbarTemplate} ></Toolbar>
            <DataTable stripedRows value={filteredAppointments} size='small' paginator rows={10}
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    rowsPerPageOptions={[10, 25, 50]} dataKey="id" 
                    
                    filters={filters} filterDisplay="menu" globalFilterFields={['doctorName', 'reason', 'notes', 'status']}
                    emptyMessage="No appointments found." currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries">
                <Column field="doctorName" header="Doctor" sortable filter filterPlaceholder="Search by name" style={{ minWidth: '14rem' }} />
                <Column field="appointmentTime" header="Appointment Time" sortable filter filterPlaceholder="Search by name" style={{ minWidth: '14rem' }} body={timeTemplate} />
                 <Column field="reason" header="Reason" sortable filter filterPlaceholder="Search by name" style={{ minWidth: '14rem' }} />
                <Column field="notes" header="Notes" sortable filter filterPlaceholder="Search by name" style={{ minWidth: '14rem' }} />
                 <Column field="status" header="Status" sortable filterMenuStyle={{ width: '14rem' }} style={{ minWidth: '14rem' }} body={statusBodyTemplate} filter  />
                
                <Column headerStyle={{ width: '14rem', textAlign: 'center' }} field="action" header="Actions"  bodyStyle={{ textAlign: 'center', overflow: 'visible' }} body={actionBodyTemplate} /> 
            </DataTable>

            <Modal  size="lg" className='text-xl font-semibold text-primary-400' opened={opened} onClose={close} title={<div>Schedule Appointment</div>} centered>
               <LoadingOverlay visible={loading} zIndex={1000} overlayProps={{radius:"sm",blur:2}}/>     
              <form onSubmit={form.onSubmit(handleSubmit)}
              className='grid grid-cols-1 gap-5'>
                <Select {...form.getInputProps("doctorId")}
                withAsterisk data={doctors} label="doctor" placeholder='select a doctor'/>

                <DateTimePicker minDate={new Date()} {...form.getInputProps("appointmentTime")}
                withAsterisk label="Appointment Time" placeholder='pick date and time'/>
                <Select {...form.getInputProps("reason")} data={appointmentReasons}
                withAsterisk label="Reason for Appointment" placeholder='Enter the reason for appointment'/>
                <Textarea {...form.getInputProps("notes")}
                 withAsterisk label="additional Notes" placeholder='Enter any additional notes'/>
                 <Button type='submit' variant='filled' fullWidth >submit</Button>
                
            </form>

            </Modal>

        </div>
    );
}
export default Appointment;