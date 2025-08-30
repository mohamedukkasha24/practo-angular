import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Environment } from '../../environments/environment';
import { Constant } from '../constant/constant';
import { ApiResponseModel, Hospital, User } from '../classes/Hospital.model';

@Injectable({
  providedIn: 'root',
})
export class HospitalService {
  constructor(private http: HttpClient) {}

  registerHospital(obj: Hospital): Observable<ApiResponseModel> {
    return this.http.post<ApiResponseModel>(
      Environment.api_url + Constant.API_END_POINT.ADD_NEW_HOSPITAL,
      obj
    );
  }

  login(obj: User): Observable<ApiResponseModel> {
    return this.http.post<ApiResponseModel>(
      Environment.api_url + Constant.API_END_POINT.LOGIN,
      obj
    );
  }


}
