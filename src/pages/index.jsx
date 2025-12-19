import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "@/components/layer/Header";
import { Privateinfo } from "@/components/steps/Privateinfo";
import { Label } from "@/components/ui/Label";
import { Contactinfo } from "@/components/steps/ContactInfo";
import { initialValues } from "@/constants/initial";
import { ProfileImage } from "@/components/steps/ProfileImage";
import { Success } from "@/components/steps/Success";
import { validateStepOne } from "@/utils/validator";

const Container = [Privateinfo, Contactinfo, ProfileImage, Success];

const Home = ({}) => {
  const [step, setStep] = useState(0);
  const [formValues, setFormValues] = useState(initialValues);
  const [formErrors, setFormErrors] = useState();

  const StepComponent = Container[step];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((previous) => ({ ...previous, [name]: value }));
  };

  const nextStep = () => {
    if (step < Container.length - 1) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = () => {
    const { errors, isValid } = validateStepOne(formValues);
    setFormErrors(errors);

    // let result;

    // if (step === 0) result = validateStepOne(formValues);

    if (isValid) nextStep();
  };
  // console.log(formErrors);
  // export const index = () => {
  return (
    <div className="bg-[#F4F4F4] w-full h-[100vh] flex justify-center items-center">
      <AnimatePresence mode="wait">
        {/* <motion.div
          key={step}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        > */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0, height: step === 3 ? 300 : 655 }} // success vs normal
          transition={{ duration: 0.35, ease: "easeInOut" }}
          exit={{ opacity: 0, x: -50 }}
          className="bg-white w-120 p-8 flex flex-col justify-between overflow-hidden"
        >
          {/* <div className="bg-[#FFFFFF] w-120 h-[655px] p-8 flex flex-col gap-15 justify-between "> */}
          <div className="flex gap-7 flex-col">
            {step < 3 && <Header />}
            <StepComponent
              formValues={formValues}
              handleChange={handleChange}
              formErrors={formErrors}
              setFormErrors={setFormErrors}
            />
          </div>
          {step < 3 && (
            <div className="flex flex-row gap-2">
              {step > 0 && (
                <button
                  onClick={prevStep}
                  disabled={step === 0}
                  className="w-32 h-11 gap-2 bg-[white] text-black border rounded-md"
                >
                  Back
                </button>
              )}
              <button
                onClick={() => {
                  handleSubmit(), nextStep();
                }}
                type="button"
                className="w-104 h-11 gap-2 bg-[#121316] text-white rounded-md"
                // onClick={handleSubmit}
              >
                Continue
              </button>
            </div>
          )}
          {/* </div> */}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Home;
// "use client";

// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { Header } from "@/components/layer/Header";
// import { Privateinfo } from "@/components/steps/Privateinfo";
// import { Contactinfo } from "@/components/steps/ContactInfo";
// import { ProfileImage } from "@/components/steps/ProfileImage";
// import { Success } from "@/components/steps/Success";
// import { initialValues } from "@/constants/initial";
// import {
//   validateStepOne,
//   validateStepTwo,
//   validateStepThree,
// } from "@/utils/validator";

// const Container = [Privateinfo, Contactinfo, ProfileImage, Success];

// export default function Home() {
//   const [step, setStep] = useState(0);
//   const [formValues, setFormValues] = useState(initialValues);
//   const [formErrors, setFormErrors] = useState({});

//   const StepComponent = Container[step];

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;

//     setFormValues((prev) => ({
//       ...prev,
//       [name]: files ? files[0] : value,
//     }));

//     setFormErrors((prev) => ({
//       ...prev,
//       [name]: "",
//     }));
//   };

//   const validateCurrentStep = () => {
//     if (step === 0) return validateStepOne(formValues);
//     if (step === 1) return validateStepTwo(formValues);
//     if (step === 2) return validateStepThree(formValues);
//     return { isValid: true, errors: {} };
//   };

//   const handleContinue = () => {
//     const { errors, isValid } = validateCurrentStep();
//     setFormErrors(errors);

//     if (!isValid) return;

//     if (step < Container.length - 1) {
//       setStep(step + 1);
//     }
//   };

//   const handleBack = () => {
//     if (step > 0) setStep(step - 1);
//   };

//   return (
//     <div className="bg-[#F4F4F4] w-full h-screen flex items-center justify-center">
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={step}
//           initial={{ opacity: 0, x: 50 }}
//           animate={{
//             opacity: 1,
//             x: 0,
//             height: step === 3 ? 300 : 655,
//           }}
//           exit={{ opacity: 0, x: -50 }}
//           transition={{ duration: 0.35 }}
//           className="bg-white w-120 p-8 flex flex-col justify-between overflow-hidden"
//         >
//           <div className="flex flex-col gap-6">
//             {step < 3 && <Header />}

//             <StepComponent
//               formValues={formValues}
//               handleChange={handleChange}
//               formErrors={formErrors}
//             />
//           </div>

//           {step < 3 && (
//             <div className="flex gap-3">
//               {step > 0 && (
//                 <button
//                   onClick={handleBack}
//                   className="w-32 h-11 border rounded-md"
//                 >
//                   Back
//                 </button>
//               )}

//               <button
//                 onClick={handleContinue}
//                 className="flex-1 h-11 bg-[#121316] text-white rounded-md"
//               >
//                 Continue
//               </button>
//             </div>
//           )}
//         </motion.div>
//       </AnimatePresence>
//     </div>
//   );
// }
