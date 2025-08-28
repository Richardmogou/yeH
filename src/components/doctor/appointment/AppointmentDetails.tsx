import { Anchor, Badge, Breadcrumbs, Card, Divider, Group, Stack, Tabs, Text } from '@mantine/core'
import { title } from 'process';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getAppointmentDetails } from '../../../service/AppointmentService';
import { IconCalendar, IconClipboardHeart, IconMail, IconMapPin, IconMedicineSyrup, IconMessageCircle, IconPhone, IconPhoto, IconStethoscope, IconUser, IconVaccine } from '@tabler/icons-react';
import dayjs from 'dayjs';
import ApReport from './ApReport';
import Prescriptions from './Prescriptions';

const AppointmentDetails = () => {
    const {id}= useParams();
   const [appointment, setAppointment]=useState<any>({});
   useEffect(()=>{
    getAppointmentDetails(id).then((res)=>{
        console.log("Appointment Details:", res);
        setAppointment(res);
    }).catch((err)=>{
        console.error("Error fetching appointment details:", err)
    })
   }, [id]);
    const {
  
   appointmentTime,
    doctorId,
    doctorName,
    notes,
    patientEmail,
    patientAddress,
    patientName,
    patientPhone,
    reason,
    status,
  } = appointment;
   const formattedDate = dayjs(appointmentTime).isValid()
    ? dayjs(appointmentTime).format('DD MMM YYYY, HH:mm')
    : 'Invalid date';
  return (
    <div className='m-20'>
        <Breadcrumbs my={'lg'}>
        <Link className='text-primary-400 hover:underline' to="/doctor/dashboard">Dashboard</Link>
        <Link className='text-primary-400 hover:underline' to="/doctor/appointment">Appointments</Link>
        <Text className='text-primary-400'>Details</Text>
        </Breadcrumbs>
        <Card className=' w-[750px]' bg-gradient-to-tr from-primary-100 to-primary-200 backdrop-blur-md bg-opacity-60  shadow="md" radius="md" padding="lg" withBorder>
      <Group justify="space-between" mb="xs">
        <Text fw={600}>Patient {appointment.patientName}</Text>
        <Badge color={appointment.status === 'CANCELLED' ? 'red' : 'green'} variant="light">
            {appointment.status}
        </Badge>
      </Group>

      <Stack gap="xs">
        <Text size="sm" color="dimmed" className='flex flex-1 gap-2 items-center'>
           
          <IconCalendar size={16} style={{ marginRight: 6 }} />
           <strong>Date:</strong>
          {formattedDate}
        </Text>

        <Text size="sm" className='flex flex-1 gap-2 items-center'>
             
          <IconUser size={16} style={{ marginRight: 6 }} />
           <strong>Doctor Name: </strong>
          Dr. {doctorName || `#${doctorId}`}
        </Text>

        <Text size="sm" className='flex flex-1 gap-2 items-center'>
        
          <IconUser size={16} style={{ marginRight: 6 }} />
          <strong>Patient Name :</strong>
          Patient: {patientName || `#${appointment.patientId}`}
        </Text>

        <Text size="sm" className='flex flex-1 gap-2 items-center'>
        
          <IconMail size={16} style={{ marginRight: 6 }} />
          <strong>Patient Email:</strong>
          {patientEmail || 'No email provided'}
        </Text>

        <Text size="sm" className='flex flex-1 gap-2 items-center'>
             
          <IconPhone size={16} style={{ marginRight: 6 }} />
           <strong>Patient Phone: </strong>
          {patientPhone || 'No phone number'}
        </Text>

        <Text size="sm" className='flex flex-1 gap-2 items-center'>
             
          <IconMapPin size={16} style={{ marginRight: 6 }} />
           <strong>Patient Address :</strong>
          {patientAddress || 'No address provided'}
        </Text>

        <Text size="sm" className='flex flex-1 gap-2 items-center'>
              <strong>Appointment Reasons: </strong>
          {reason || 'No reason specified'}
        </Text>

        <Text size="sm" mt="md" className='flex flex-1 gap-2 items-center'>
              <strong>Note :</strong>
          Notes: {notes || 'No notes'}
        </Text>
      </Stack>
    </Card>
    <Tabs variant="pills" my="md" defaultValue="medical" >
        <Tabs.List>
            <Tabs.Tab  value="medical" leftSection={<IconStethoscope size={20}/>}>
                Medical History
            </Tabs.Tab>
             <Tabs.Tab  value="prescriptions" leftSection={<IconMedicineSyrup size={20}/>}>
               Prescriptions
            </Tabs.Tab>
            <Tabs.Tab  value="reports" leftSection={<IconClipboardHeart size={20}/>}>
                Reports
            </Tabs.Tab>
        </Tabs.List>
        <Divider my={"md"}/>
        <Tabs.Panel value='medical'>
            Medical
        </Tabs.Panel>
         <Tabs.Panel value='prescriptions'>
            <Prescriptions/>
        </Tabs.Panel>
         <Tabs.Panel value='reports'>
            <ApReport appointment={appointment}/>
        </Tabs.Panel>
    </Tabs>
    </div>
  )
}

export default AppointmentDetails