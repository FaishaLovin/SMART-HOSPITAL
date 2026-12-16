/*===============================
SMART HOSPITAL JAVASCRIPT
===============================*/

/*=============================
LOGIN
=============================*/

    const loginForm=document.getElementByld("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submi", function (event) {

            event.preventDefault();

            const username=
            document.getElementByld("username").value;

            const password=
             document.getElementByld("password").value;

             const userType=
               document.getElementByld("userType").value;

               /*check empty fields*/

               if (username===""||
                password==="" ||
                userType===""){

                    alert("please fill in all the fields.");
                    window.location.href ="patient.html";
                }
                
                  else if( userType==="doctor"){

                    alert("Doctor login successful!");

                    window.location.href= "doctor.html";
                    
                }

                else if(userType==="Admin"){

                    alert("Administrator login successful!");

                    window.location.href="admin.html";
                }

        });
        
    }

    /*==================================
    APPOINTMENT BOOKING
    ==================================*/

    const appointmentForm=
      document.getElementByld("appointmentform");

      if(appointmentForm){

        appointmentForm.addEventListener(
            "submit",
            function(event){

                event.preventDefault();

                const patient=
                  document.getElementByld(
                    "patientName"
                  ).value;

                  const department=
                    document.getElementByld(
                        "department"
                    ).value;

                    const doctor=
                     document.getElementById(
                      "doctor"
                     ).value;

                     const date=
                      document.getElementById(
                        "appointmentDate"
                      ).value;

                      const time=
                       document.getElementById(
                        "appointment Time"
                       ).value;


                       /*check fields*/

                       if(
                        patient===""||
                        department===""||
                        doctor===""||
                        time===""||
                       ){

                        alert(
                          "please fill in all appointment details."
                        );

                        return;
                       }

                       /*Display appointment*/

                       document.getElementById(
                         "appointmentResult"
                       ).innerHTML=`

                       <div class="card">

                       <h3>
                         Appointment Booked Successfully
                       </h3>

                       <p>
                         <strong>Department:</strong>
                         ${patient}
                         </p>

                         <p>
                           <strong>Department:</strong>
                           ${department}
                         </p>

                         <p>
                            <strong>Doctor:</strong>
                            ${doctor}
                          </p>

                          <p>
                             <strong>Date:</strong>
                             ${date}
                          </p>

                          <p>
                             <strong>Time:</strong>
                             ${time}
                          </p>

                          </div>

                          `.,


                          /*clear form*/

                          appointmentForm.reset()
                         
                      }
    
                  );

                }

                /*======================
                PAYMENT
                ======================*/

                function makePayment(){

                  const confirmation=
                      confirm(
                        "Are you sure you want to pay   Ksh?"
                      );


                      if(confirmation){
                        alert(
                         "payment successful! Your receipt has been generated" 
    