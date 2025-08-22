import { useState } from 'react';

const PhoneNumberInputBox = () => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [disabled, setDisabled] = useState(true);

    const handleChange = (event) => {
        const input = event.target.value;
    
        const formattedInput = input.replace(/\D/g, ''); // Remove non-digit characters
        let phoneNumberLength = formattedInput.length;

        if(phoneNumberLength < 4) {
            setPhoneNumber(formattedInput); // Allow less than 4 digits
            return; // Exit early if less than 4 digits 
        }
        if(phoneNumberLength < 7) {
            setPhoneNumber(`(${formattedInput.slice(0, 3)})-${formattedInput.slice(3)}`); // Format as (XXX)-XXXX
            return; // Exit early if less than 7 digits
        }
        if(phoneNumberLength > 6 && phoneNumberLength <= 10) {
             if(phoneNumberLength > 9) {
            setDisabled(false);
        } else {
            setDisabled(true);
        }
        return setPhoneNumber(`(${formattedInput.slice(0, 3)})-${formattedInput.slice(3, 6)}-${formattedInput.slice(6)}`); // Format as XXX-XXX-XXXX  
        }
    }

    const clickHandler = () => {
        console.log(phoneNumber);
        alert(`Phone number submitted: ${phoneNumber}`);
    }

    return (
        <div>
            <input
                type="text"
                value={phoneNumber}
                onChange={handleChange}
                placeholder="Enter phone number"
            />
            <p>Formatted Phone Number: {phoneNumber}</p>
            <button onClick={clickHandler} disabled={disabled}>
                Submit
            </button>
        </div>
    )
}
export default PhoneNumberInputBox;