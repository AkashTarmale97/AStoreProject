import { Component } from '@angular/core';
import {  OnDestroy } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {  Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit,OnDestroy{

products:string[]=['Laptops','Mobiles','Chargers','tv','Watches'];
currentPlaceholder:string=this.products[0];
private placeholderIndex = 0;
private intervalId: any;

constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.startPlaceholderRotation();
    }
  }


startPlaceholderRotation(){
  this.intervalId = setInterval(()=>{
    this.placeholderIndex = (this.placeholderIndex + 1) % this.products.length;
    this.currentPlaceholder = this.products[this.placeholderIndex];
  },2000);
  
}
ngOnDestroy(): void {
  if(this.intervalId){
    clearInterval(this.intervalId);
  }
}

performSearch(){

}
login(){

}

}
