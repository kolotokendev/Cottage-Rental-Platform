export class Cottage{
  id!:number;
  ownerId!:number ;
  name!:string;
  place!:string;
  services!:string;
  priceOnSeason!:number;
  priceOffSeason!:number;
  phone!:string;
  latitude!:number;
  longitude!:number;
  gallery!:string[];
  rating!:number;
  forbidenUntil!:string;
  forbiden!:boolean;
}

export class CottageManage{
  id!:number;
  name!:string;
  place!:string;
  last_three_rating!:boolean;
  rating!:number;
  forbiden!:boolean;
}

export class GuestInfo{
totalCottages!:number;
totalOwners!:number;
totalTourist!:number;
reservation1d!:number;
reservation7d!:number;
reservation30d!:number;
}
