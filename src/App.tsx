
import { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Password } from 'primereact/password';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { useNavigate } from "react-router-dom";
import { Button } from 'primereact/button';
import './index.css'
import "./App.css";


export default function BasicDemo() {
    const [value, setValue] = useState<string>('');
    const [Pass, setpass] = useState<string>('');
    const navigate = useNavigate();
   

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  if (!value && !Pass){
    alert("❌Please enter the details")
    return;
  }
  else if(!value){
    alert("❌Please enter the Username")
    return;
  }
  else if(!Pass){
     alert("❌Please enter the Password")
    return;
  }
  else{
    
    alert("✅ Successfully submitted");
    navigate("/next");
    
  }
};

    return (
    <div className="login-container">
  <div className="form-box">
    <h2 className ="main-heading">Calculator</h2>
    <form onSubmit={handleSubmit}>
    <h3 className ="heading">User Name</h3>
    <InputText
      id="username"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />

    <h4 className ="heading">Password</h4>
    <Password
      value={Pass}
      onChange={(e) => setpass(e.target.value)}
      feedback={false}
      toggleMask
    />
       
   <div className="card flex justify-content-center">
           <Button label="Login" type="submit" />
             
      
        </div>
</form>
      
    
  </div>
</div>

      
  );
    
}
        