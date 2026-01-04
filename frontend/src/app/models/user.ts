export enum Sex {
    MALE  = 'MALE',
    FEMALE = 'FEMALE'
}

export enum Visitor {
    TOURIST = 'TOURIST',
    OWNER = 'OWNER',
    ADMINISTRATOR = 'ADMINISTRATOR'
}

export enum Status {
  REQUEST = 'REQUEST',
  ACTIVE = 'ACTIVE',
  DEACTIVE = 'DEACTIVE',
}

export class User{
  id!:number;
  username!:string;
  password!:string;
  firstName!:string;
  lastName!:string;
  sex!:Sex;
  address!:string;
  phone!:string;
  email!:string;
  creditCard!:string;
  visitor!:Visitor;
  picture:string='';
  status!:Status;

}

export class ChangePassword{
  username!:string;
  oldpassword!:string;
  newpassword!:string;
  confirmPassword!:string;
}

export class UserManage{
  id!:number;
  username!:string;
  firstname!:string;
  lastname!:string;
  address!:string;
  status!:Status;
  activated!:boolean;
}

