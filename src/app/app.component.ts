import { Component } from '@angular/core';
import { FormGroup,FormBuilder,FormControl,Validators, AbstractControl } from '@angular/forms';

export function ageRangeValidator(control: AbstractControl): { [key: string]: boolean } | null {
  const val = control.value;
  if (val !== null && (isNaN(val) || val < 18 || val > 30)) {
    return { ageRange: true };
  }
  return null;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  title = 'SM';
   headerBgColor = 'blueviolet';
   textColor = 'teal';
   changeTextColor(newColor: string) {
    this.textColor = newColor;
  }
   classList = ['11th Standard', '12th Standard'];
  SignUpForm:FormGroup;
  FirstName:string="";
  LastName :string="";
  Age:string="";
  Email : string="";
  Password : string = "";

  constructor(private formbuilder : FormBuilder)
  {
    this.SignUpForm=formbuilder.group({
    fname: ['', [Validators.required, Validators.minLength(2)]],
    lname: ['', [Validators.required, Validators.minLength(2)]],
    age: ['', [Validators.required, Validators.pattern('^[0-9]*$'), ageRangeValidator]],
    gender: ['', Validators.required],
    _class: ['', Validators.required], 
    

    Emailid: [
    '',
    [
      Validators.required,
      Validators.email,
      Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)
    ]
  ],
    userpassword: ['', [Validators.required, Validators.minLength(6)]],
    mobile: ['', [
    Validators.required,
    Validators.pattern('^((\\+91-?)|0)?[0-9]{10}$')

    ]]
    });
  }
   get classControl() {
    return this.SignUpForm.get('_class');
  }

  get gender() {
    return this.SignUpForm.get('gender');}
  ngOnInit(){

  }
PostData() {
  console.log(this.SignUpForm.value);
}

}
