import { Component, OnInit} from '@angular/core';
import { ApiResponseModel, Appointment } from '../../core/classes/Hospital.model';
import { FormsModule } from '@angular/forms';
import { AppointmentService } from '../../core/services/appointment.service';

@Component({
  selector: 'app-appointment-list',
  imports: [FormsModule],
  templateUrl: './appointment-list.component.html',
  styleUrl: './appointment-list.component.css'
})
export class AppointmentListComponent implements OnInit {


  newAppointment: Appointment = new Appointment();
  appointmentList:Appointment[] = [];

  constructor(private appointmentSrv: AppointmentService){
       const loggedData = localStorage.getItem('practoLogin');
    if(loggedData != null){
      this.newAppointment.hospitalId = JSON.parse(loggedData).hospitalId;
    }
  }

  ngOnInit(): void {
    this.getAllAppoints();
  }

  bookAppointment(){
    this.appointmentSrv.newAppointment(this.newAppointment).subscribe((res:ApiResponseModel)=>{
      if(res.result){
           alert('Appointment Booked Successfully');
           this.getAllAppoints();
      } else {
          alert(res.message)
      }
    })
  }

  getAllAppoints(){
    this.appointmentSrv.getAppointmentbyHospital(this.newAppointment.hospitalId).subscribe((Res:ApiResponseModel)=>{
       this.appointmentList = Res.data;
    })
  }
}
