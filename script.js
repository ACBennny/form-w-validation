/********************************************************
 * Functioalities for a form with validation
 * 
 * @author (Anyanwu Benedict Chuwkwuemeka)
 * @version 0.01
 ********************************************************/


    window.addEventListener("load", () => 
    {
        // Definitions

            // Developer Page
            const devPage = "https://acbennny.netlify.app";

            // See & Hide password
            tgl_pass_fld_state();

            // The Form
            const theForm = document.querySelector("#form_id");

            // All Form fields
            const allFormFields = theForm.querySelectorAll(".inp_cls");

            // Full name
            const newFullName = document.querySelector("#fn_inp_id");
            const newFullNameWarn = document.querySelector("#fn_warn");
            let isFullNameValid = false;

            // Email
            const new_email_cond = new RegExp("^[A-Za-z0-9@.%_+-]*$");
            const newEmail = document.querySelector("#em_inp_id");
            const newEmailWarn = document.querySelector("#em_warn");
            let isEmailValid = false;

            // Password
            const new_pass_cond = new RegExp("^[A-Za-z0-9!@#$%^&*_+-~`)(></\"?|]");
            const newPassword = document.querySelector("#pw_inp_id");
            const newPassWarn = document.querySelector("#pw_warn");
            let isPassValid = false;

            // Phone Number
            const new_phone_cond = new RegExp("^[+0-9]*$");
            const newPhoneNo = document.querySelector("#phn_inp_id");
            const newPhoneNoWarn = document.querySelector("#phn_warn");
            let isPhoneNoValid = false;

            // Card Number
            const card_num_cond = new RegExp("^[0-9]*$");
            const cardNum = document.querySelector("#cdno_inp_id");
            const cardNumWarn = document.querySelector("#cdno_warn");
            let isCardNumValid = false;

            // Card Expiry date
            const card_exp_cond = new RegExp("^[0-9]*$");
            const cardExp = document.querySelector("#cdexp_inp_id");
            const cardExpWarn = document.querySelector("#cdexp_warn");
            let isCardExpValid = false;

            // Card Security Code
            const card_code_cond = new RegExp("^[0-9]*$");
            const cardCode = document.querySelector("#cdcvc_inp_id");
            const cardCodeWarn = document.querySelector("#cdcvc_warn");
            let isCardCodeValid = false;

            // Card Full Name
            const cardName = document.querySelector("#cdfn_inp_id");
            const cardNameWarn = document.querySelector("#cdfn_warn");
            let isCardNameValid = false;

            // Reset button
            const resetBtn = document.querySelector("#form_reset");

            // Submit button
            const sbmtBtn = document.querySelector("#form_submit");

        
        // Prevent submission when switching to the next field
        
            allFormFields.forEach((fld) => 
            {
                fld.addEventListener("keydown", (e) => 
                {
                    if((typeof e !== "undefined") && (typeof e.key !== "undefined") && (e.key.toLowerCase() === "enter")) 
                        e.preventDefault();
                });
            });


        // Validates Input for Username

            // Conditions -
            /**
             *  1 - At least two (2) non-whitespace characters separated by a space
             */
            
            function validateFullName(event)
            {
                let fname = newFullName.value.toString().trim();
                let fullName_Condition = /^\s*\S+(?:\s+\S+)+\s*$/;

                // Checks if empty
                if((event.data == null) && (fname === ""))
                {
                    newFullNameWarn.textContent = "Required";
                    newFullNameWarn.classList.add("active");
                    isFullNameValid = false;
                }
                // Checks if Full name was entered
                else if(!(fullName_Condition.test(fname)))
                {
                    newFullNameWarn.textContent = "First and last name required";
                    newFullNameWarn.classList.add("active");
                    isFullNameValid = false;
                }
                else
                {
                    newFullNameWarn.textContent = "";
                    newFullNameWarn.classList.remove("active");
                    isFullNameValid = true;
                } 
            }

            newFullName.addEventListener("input" , validateFullName);

            // Switch to the next field
            newFullName.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isFullNameValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    newEmail.focus();
                }
            }


        // Validates Input for Email

            // Conditions -
            /**
             *  1 - Should be valid and active
             *  2 - Will be verified before account can be created
             *  3 - Characters allowed a-z , A-Z , 0-9, hyphen(unltd), underscore(uLtd), period(1)
             */

            // Allows a-z , A-Z , 0-9, hyphen(unltd), underscore(uLtd), period(1)
            newEmail.addEventListener("beforeinput", (event) => 
            {
                if (event.data != null && !(new_email_cond.test(event.data))) 
                    event.preventDefault();
            });

            // Validation function For "Email"
            function validateNewEmail(event)
            {
                let eml = newEmail.value.toString().trim();
                let check_for_AtSign_in_Email = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

                // Checks if the field is empty
                if((event.data == null) && (eml === ""))
                {
                    newEmailWarn.textContent = "Required";
                    newEmailWarn.classList.add("active");
                    isEmailValid = false;
                }
                else if(!(check_for_AtSign_in_Email.test(eml)))
                {
                    newEmailWarn.textContent = "Invalid Email";
                    newEmailWarn.classList.add("active");
                    isEmailValid = false;
                }
                // If all conditions are met, the Email is valid, i.e "true";
                else
                {
                    newEmailWarn.textContent = "";
                    newEmailWarn.classList.remove("active");
                    isEmailValid = true;
                }
            }

            newEmail.addEventListener("input" , validateNewEmail);

            // Switch to the next field
            newEmail.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isEmailValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    newPassword.focus();
                }
            }


        // Validates Input for Password

            // Conditions -
            /**
             *  1 - Must contain at least one of: "a-z" , "A-Z" , "0-9" , "special character"
             */

            // Password Regex - Allows all except spaces
            newPassword.addEventListener("beforeinput", (event) => 
            {
                if(event.data != null && !(new_pass_cond).test(event.data))
                event.preventDefault();
            });

            // Validation for Password
            function validateNewPassword(event) 
            {
                const pass = newPassword.value.toString();
                const userPass_Cond_SpecialChar = /\W/g;
                const userPass_Cond_num = /\d/g;
                const userPass_Cond_Lett_Upr = /[A-Z]/g;
                const userPass_Cond_Lett_Lwr = /[a-z]/g;

                // Checks if there is any value in the input feild
                if(((pass === "") && (pass.length <= 0)))
                {
                    if((newPassWarn != null))
                    {
                        newPassWarn.innerHTML = `Required`;
                        newPassWarn.classList.add("active");
                    }
                    isPassValid = false;
                }
                // Checks if the input fits the specified pattern
                else if(!(pass.match(userPass_Cond_SpecialChar) 
                    && pass.match(userPass_Cond_num)
                    && pass.match(userPass_Cond_Lett_Upr)
                    && pass.match(userPass_Cond_Lett_Lwr)
                ))
                {
                    if((newPassWarn != null))
                    {
                        newPassWarn.innerHTML = 
                        `
                            Password must contain:
                            </br>
                            1. Uppercase and lowercase letter
                            </br>
                            2. Special character ex. "/$%^&*"
                            </br>
                            3. A number 0-9
                            </br>
                            4. At least eight characters
                            </br>
                        `;
                        newPassWarn.classList.add("active");
                    }
                    isPassValid = false;
                }
                // Checks if the pattern is less "8" characters and above than "100" characters
                else if(((pass.length > 0) && (pass.length < 8)))
                {
                    if((newPassWarn != null))
                    {
                        newPassWarn.innerHTML = `Password length must be at least 8 characters`;
                        newPassWarn.classList.add("active");
                    }
                    isPassValid = false;
                }
                // If all checks are completed then it is accepted
                else
                {
                    if((newPassWarn != null))
                    {
                        newPassWarn.innerHTML = ``;
                        newPassWarn.classList.remove("active");
                    }
                    isPassValid = true;
                }
            }

            newPassword.addEventListener("input" , validateNewPassword);

            // Switch to the next field
            newPassword.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isPassValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    newPhoneNo.focus();
                }
            }
            

        // Validates Input for Phone Number using E.164 standard for international numbers

            // Conditions -
            /**
             *  1 - Allows "+" along with up to 15 digits
             */

            // Phone Number regex
            newPhoneNo.addEventListener("beforeinput", (event) => 
            {
                if (event.data != null && !(new_phone_cond.test(event.data)))
                    event.preventDefault();
            });

            // Validate Phone Number
            function validatePhoneNo(event)
            {
                const phnInp = newPhoneNo.value.toString().trim().toLowerCase();
                const valPhnNo = /^\+?[1-9]\d{6,14}$/;
                
                if((event.data == null) && (phnInp === ""))
                {
                    newPhoneNoWarn.classList.add("active");
                    newPhoneNoWarn.textContent = "Required";
                }
                else if(!(valPhnNo.test(phnInp)))
                {
                    newPhoneNoWarn.classList.add("active");
                    newPhoneNoWarn.textContent = "Invalid Phone No.";
                    isPhoneNoValid = false;
                }
                else
                {
                    newPhoneNoWarn.classList.remove("active");
                    newPhoneNoWarn.textContent = "";
                    isPhoneNoValid = true;
                }
            }

            newPhoneNo.addEventListener("input", validatePhoneNo);

            // Switch to the next field
            newPhoneNo.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isPhoneNoValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    cardNum.focus();
                }
            }
            

        // Validates Input for Card Number

            // Conditions -
            /**
             *  1 - Should be at least thirteen (13) numbers
             */

            // Allows 0-9
            cardNum.addEventListener("beforeinput", (event) => 
            {
                if (event.data != null && !(card_num_cond.test(event.data))) 
                    event.preventDefault();
            });

            // Validation function For "Card Number"
            // Adds a space after every four (4) numbers
            function validateCardNum(e)
            {
                // Checks if the field is empty
                if((e.data == null) && (cardNum.value.toString().length <= 0))
                {
                    cardNumWarn.textContent = "Required";
                    cardNumWarn.classList.add("active");
                    isCardNumValid = false;
                }
                // Checks if the card number length is less than the specified
                else
                {
                    const cardNumInp = e.target;
                    const cardNumVal = cardNumInp.value;
                    const cursor = cardNumInp.selectionStart;

                    // Store only digits
                    const digits = cardNumVal.replace(/\D/g, '');

                    // Format & break into groups of four (4)
                    const newCardNum = digits.match(/.{1,4}/g)?.join(' ') || '';

                    // Calculate the numnber of digits before the cursor
                    const digitsBeforeCursor = cardNumVal.slice(0, cursor).replace(/\D/g, '').length;

                    // Rebuild string and find new cursor position
                    let newCursor = 0;
                    let digitCount = 0;

                    for (let i = 0; i < newCardNum.length; i++) 
                    {
                        if (/\d/.test(newCardNum[i])) 
                        {
                            digitCount++;
                        }
                        if (digitCount === digitsBeforeCursor) 
                        {
                            newCursor = i + 1;
                            break;
                        }
                    }

                    cardNumInp.value = newCardNum;
                    cardNumInp.setSelectionRange(newCursor, newCursor);

                    if(digits.length < 13)
                    {
                        cardNumWarn.textContent = "Card number must be at least 13 digits long";
                        cardNumWarn.classList.add("active");
                        isCardNumValid = false;
                    }
                    // If all conditions are met, the input is valid, i.e "true";
                    else
                    {
                        cardNumWarn.textContent = "";
                        cardNumWarn.classList.remove("active");
                        isCardNumValid = true;
                    }
                }
            }

            cardNum.addEventListener("input" , validateCardNum);

            // Switch to the next field
            cardNum.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isCardNumValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    cardExp.focus();
                }
            }


        // Validates Input for Expiry Date

            // Conditions -
            /**
             *  1 - Should be in the format "MM/YY"
             */

            // Allows 0-9
            cardExp.addEventListener("beforeinput", (event) => 
            {
                if (event.data != null && !(card_exp_cond.test(event.data))) 
                    event.preventDefault();
            });

            // Validation function For "Security Code"
            // Also Formats the input to "MM/YY"
            function validateCardExp(e)
            {
                let input = e.target;
                let raw = input.value;
                let cursor = input.selectionStart;

                // Strip non-digits and cap at 4 digits
                let digits = raw.replace(/\D/g, '').slice(0, 4);

                // Checks if the field is empty
                if((e.data == null) && (digits.length <= 0))
                {
                    cardExpWarn.textContent = "Required";
                    cardExpWarn.classList.add("active");
                    isCardExpValid = false;

                    return;
                }

                // Auto-prepend "0" if user entered single-digit month (3 → 03)
                if (digits.length === 1 && parseInt(digits, 10) > 1) 
                {
                    digits = '0' + digits;
                    cursor = cursor + 1;
                }

                // Format as MM/YY
                let formatted = '';

                if (digits.length >= 3) 
                {
                    formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
                } 
                else 
                {
                    formatted = digits;
                }

                // Detect if slash was added
                const addedSlash = formatted[cursor - 1] === '/' && raw[cursor - 2] !== '/';
                let newCursor = cursor;

                if (raw.length < formatted.length && addedSlash) 
                {
                    newCursor++;
                }

                input.value = formatted;
                input.setSelectionRange(newCursor, newCursor);

                if((digits > 4))
                {
                    const month = parseInt(digits.slice(0, 2), 10);
                    const year = parseInt(digits.slice(2), 10);

                    // Get last 2 digits of current year
                    const currYr = new Date().getFullYear() % 100;
                    const maxValidYear = currYr + 50;

                    const isMonthValid = month >= 1 && month <= 12;
                    const isYearValid = year >= currYr && year <= maxValidYear;

                    if (!isMonthValid || !isYearValid) 
                    {
                        cardExpWarn.classList.add("active");
                        cardExpWarn.textContent = "Invalid expiry date";
                        isCardExpValid = false;
                    }
                    else
                    {
                        cardExpWarn.classList.remove("active");
                        cardExpWarn.textContent = '';
                        isCardExpValid = true;
                    }
                    return;
                }
                cardExpWarn.textContent = "Invalid expiry date";
                isCardExpValid = false;
            }

            cardExp.addEventListener("input" , validateCardExp);

            // Switch to the next field
            cardExp.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isCardExpValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    cardCode.focus();
                }
            }


        // Validates Input for Security Code

            // Conditions -
            /**
             *  1 - Should be at least three (3) numbers
             */

            // Allows 0-9
            cardCode.addEventListener("beforeinput", (event) => 
            {
                if (event.data != null && !(card_code_cond.test(event.data))) 
                    event.preventDefault();
            });

            // Validation function For "Security Code"
            function validateSecCode(event)
            {
                // Return if value is not a number
                if(!(/^\d+$/.test(cardCode.value)))
                {
                    cardCodeWarn.textContent = "Invalid Security Code";
                    cardCodeWarn.classList.add("active");
                    isCardCodeValid = false;
                    return;
                }

                // Strip non-digits and cap at 4 digits
                let digits = cardCode.value.replace(/\D/g, '');

                // Checks if the field is empty
                if((event.data == null) && (digits.length <= 0))
                {
                    cardCodeWarn.textContent = "Required";
                    cardCodeWarn.classList.add("active");
                    isCardCodeValid = false;
                }
                else if((digits.length < 3))
                {
                    cardCodeWarn.textContent = "Invalid Security Code";
                    cardCodeWarn.classList.add("active");
                    isCardCodeValid = false;
                }
                // If all conditions are met, the input is valid, i.e "true";
                else
                {
                    cardCodeWarn.textContent = "";
                    cardCodeWarn.classList.remove("active");
                    isCardCodeValid = true;
                }
            }

            cardCode.addEventListener("input" , validateSecCode);

            // Switch to the next field
            cardCode.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isCardCodeValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    cardName.focus();
                }
            }


        // Validates Input for Card Name

            // Conditions -
            /**
             *  1 - At least two (2) non-whitespace characters separated by a space
             */
            
            function validateCardName(event)
            {
                let fname = cardName.value.toString().trim();
                let fullName_Condition = /^\s*\S+(?:\s+\S+)+\s*$/;

                // Checks if empty
                if((event.data == null) && (fname === ""))
                {
                    cardNameWarn.textContent = "Required";
                    cardNameWarn.classList.add("active");
                    isCardNameValid = false;
                }
                // Checks if Full name was entered
                else if(!(fullName_Condition.test(fname)))
                {
                    cardNameWarn.textContent = "First and last name required";
                    cardNameWarn.classList.add("active");
                    isCardNameValid = false;
                }
                else
                {
                    cardNameWarn.textContent = "";
                    cardNameWarn.classList.remove("active");
                    isCardNameValid = true;
                } 
            }

            cardName.addEventListener("input" , validateCardName);

            // Switch to the next field
            cardName.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined")) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    sbmtBtn.click();
                }
            }


        // FORM RESETTING

            // Request user confirmation befor resetting the form
            resetBtn.addEventListener("click", (e) => 
            {
                if(!(confirm("Reset form?"))) e.preventDefault();
            });


        // FORM SUBMISSION
        
            // Check if all input is valid
            function isALLFormInpValid()
            {
                if((
                    isFullNameValid == true && isEmailValid == true && isPassValid == true && isPhoneNoValid == true
                    && isCardNumValid == true && isCardExpValid == true && isCardCodeValid == true && isCardNameValid == true
                ))
                {
                    return true;
                }
                return false;
            }

            // Pre-submission
            sbmtBtn.addEventListener("click", (e) => 
            {
                if(!isALLFormInpValid())
                {
                    e.preventDefault();
                    alert("All fields must be filled in before submitting.");
                }
            });

            // In-Submission
            theForm.addEventListener("submit", (e) => 
            {
                // Stop any default action(s)
                e.preventDefault();
                
                // Go to dev's page if user prompts
                const toGo = confirm(
                    `
                        Thanks for filling out the form.\n
                        Hit the button to check my other projects\n
                        or visit '${devPage}'
                    `
                );

                if(toGo) window.open(devPage, '_blank');
            });
    });


    // Toggle input types for selected fields
    function tgl_pass_fld_state()
    {
        const passFld = document.querySelectorAll(".form_cls .inp_cls.pwd_inp_fld");
        const tglPassBtn = document.querySelectorAll(".form_cls .pw_tgl");

        // Unhides the icon to change the input type of the password
        passFld.forEach((field, i) => 
        {
            field.addEventListener("input" , () => 
            {
                // If the length is greater than zero unhide icon
                if(field.value.length > 0)
                {
                    tglPassBtn[i].classList.add("active");
                    return;
                }

                // If less than zero covert type back to password and hide icon
                field.type = "password";
                tglPassBtn[i].classList.remove("active");
            });
        });

        // Allows user to change input type for password in order to see password via onclick
        tglPassBtn.forEach((one, i) => 
        {
            one.addEventListener("click" , () => 
            {
                if(one.getAttribute("visibility") === "on")
                {
                    passFld[i].type = "password";
                    one.removeAttribute("visibility");
                    return;
                }

                passFld[i].type = "text";
                one.setAttribute("visibility", "on");
            });
        });
    }

