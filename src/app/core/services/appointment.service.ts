import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponseModel, Appointment } from '../classes/Hospital.model';
import { Environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Constant } from '../constant/constant';

@Injectable({
  providedIn: 'root',
})
export class AppointmentService {
  constructor(private http: HttpClient) {}

  newAppointment(obj: Appointment): Observable<ApiResponseModel> {
    return this.http.post<ApiResponseModel>(
      Environment.api_url + Constant.API_END_POINT.NEW_APPOINTMENT,
      obj
    );
  }

  getAppointmentbyHospital(id: number): Observable<ApiResponseModel> {
    return this.http.get<ApiResponseModel>(
      Environment.api_url +
        Constant.API_END_POINT.GET_APPOINTMENTS_BY_HOSPITAL +
        id
    );
  }
}
