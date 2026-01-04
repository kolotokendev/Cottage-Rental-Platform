import { Routes } from '@angular/router';
import { RegistrationComponent } from './registration/registration.component';
import { LoginUserComponent } from './login-user/login-user.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { LoginAdminComponent } from './login-admin/login-admin.component';
import { ProfileComponent } from './profile/profile.component';
import { GalleryComponent } from './gallery/gallery.component';
import { CottageComponent } from './cottage/cottage.component';
import { StatisticComponent } from './statistic/statistic.component';
import { ReservationPartOneComponent } from './reservation-part-one/reservation-part-one.component';
import { ReservationPartTwoComponent } from './reservation-part-two/reservation-part-two.component';
import { ReservationPartThreeComponent } from './reservation-part-three/reservation-part-three.component';
import { ReservationPartFourComponent } from './reservation-part-four/reservation-part-four.component';
import { UserManageComponent } from './user-manage/user-manage.component';
import { UserManageProfileComponent } from './user-manage-profile/user-manage-profile.component';
import { CottageManageComponent } from './cottage-manage/cottage-manage.component';
import { AdminProfileComponent } from './admin-profile/admin-profile.component';
import { TouristReservationComponent } from './tourist-reservation/tourist-reservation.component';
import { GuestComponent } from './guest/guest.component';
import { OwnerReservationComponent } from './owner-reservation/owner-reservation.component';
import { AuthGuard } from './Guard/auth.guard';


export const routes: Routes = [
{path:"", component:LoginUserComponent},
{path:"registration", component:RegistrationComponent },
{path:"login-user", component:LoginUserComponent },

{path:"owner/Profile", component:ProfileComponent, canActivate: [AuthGuard], data: { authTokenOwner: 'abc123secure' } },
{path:"owner/Reservation", component: OwnerReservationComponent, canActivate: [AuthGuard], data: { authTokenOwner: 'abc123secure' } },
{path:"owner/Cottages", component:CottageComponent, canActivate: [AuthGuard], data: { authTokenOwner: 'abc123secure' } },
{path:"owner/Statistic", component:StatisticComponent, canActivate: [AuthGuard], data: { authTokenOwner: 'abc123secure' } },
{path:"owner/Change-Password", component:ChangePasswordComponent, canActivate: [AuthGuard], data: { authTokenOwner: 'abc123secure' } },

{path:"tourist/Profile", component:ProfileComponent, canActivate: [AuthGuard], data: { authTokenTourist: 'abc123secure' } },
{path:"tourist/Cottages", component:ReservationPartOneComponent, canActivate: [AuthGuard], data: { authTokenTourist: 'abc123secure' } },
{path:"tourist/Cottage/:id", component: ReservationPartTwoComponent, canActivate: [AuthGuard], data: { authTokenTourist: 'abc123secure', authTokenRP2: 'abc123secure' } },
{path:"tourist/Make-Reservation", component: ReservationPartThreeComponent, canActivate: [AuthGuard], data: { authTokenTourist: 'abc123secure', authTokenRP3: 'abc123secure' }  },
{path:"tourist/Payment", component: ReservationPartFourComponent, canActivate: [AuthGuard], data: { authTokenTourist: 'abc123secure', authTokenRP4: 'abc123secure' } },
{path:"tourist/My-Reservation", component: TouristReservationComponent, canActivate: [AuthGuard], data: { authTokenTourist: 'abc123secure' }},
{path:"tourist/Change-Password", component:ChangePasswordComponent, canActivate: [AuthGuard], data: { authTokenTourist: 'abc123secure' }},

{path:"login-admin", component:LoginAdminComponent},
{path:"admin", component:LoginAdminComponent},
{path:"admin/Profile", component: AdminProfileComponent, canActivate: [AuthGuard], data: { authTokenAdmin: 'abc123secure' } },
{path:"admin/Manage-Users", component: UserManageComponent, canActivate: [AuthGuard], data: { authTokenAdmin: 'abc123secure' } },
{path:"admin/Manage-Cottages", component: CottageManageComponent, canActivate: [AuthGuard], data: { authTokenAdmin: 'abc123secure' } },
{path:"admin/Change-Password", component:ChangePasswordComponent, canActivate: [AuthGuard], data: { authTokenAdmin: 'abc123secure' } },
{path:"admin/User/:username", component: UserManageProfileComponent, canActivate: [AuthGuard], data: { authTokenAdmin: 'abc123secure' , authTokenU1: 'abc123secure' } },
{path:"gallery", component:GalleryComponent },
{path: "guest", component: GuestComponent }

];
