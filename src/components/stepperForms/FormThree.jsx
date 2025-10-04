import "../stepperForms/forms.css";
import dropdownarrow from "../../assets/svg/dropdownarrow.svg";
import { useState, useEffect } from "react";
import useCompensation from "../../features/contracts/useCompensation";
import CustomForm from "../../ui/CustomForm";
import Button from "../Button";

const FormThree = ({ formProps, nextStep, savedState }) => {
  const { updatePayment, isUpdating } = useCompensation();
  const [hasChanges, setHasChanges] = useState(false);

  const initialValues = {
    paymentFrequency: savedState.paymentFrequency || "",
    paymentRate: savedState.paymentRate || "",
  };

  useEffect(() => {
    const changesDetected = Object.keys(initialValues).some(
      (key) => formProps.values[key] !== initialValues[key]
    );
    setHasChanges(changesDetected);
  }, [formProps.values, initialValues]);

  return (
    <div className="flex flex-col gap-[18px]">
      <div className="text-lg font-semibold leading-normal">
        Compensation and Budget
      </div>

      <CustomForm onSubmit={formProps.handleSubmit}>
        <div className="flex flex-col w-full gap-2 relative">
          <div className="flex items-center gap-3">
            <label
              htmlFor="paymentRate"
              className="text-sm font-semibold leading-normal"
            >
              Payment Rate *
            </label>
            {formProps.errors.paymentRate && (
              <p className="text-sm text-red-500">
                {formProps.errors.paymentRate}
              </p>
            )}
          </div>
          <div className="relative flex items-center">
            <span className="ring-1 ring-black/50 rounded-s-lg font-bold bg-gray-400 px-6 p-3">
              NGN
            </span>
            <input
              type="number"
              name="paymentRate"
              onBlur={formProps.handleBlur}
              id="paymentRate"
              value={formProps.values.paymentRate}
              onChange={formProps.handleChange}
              className="w-full bg-transparent border ring-1 rounded-e-lg outline-none ring-gray-400 p-3 text-sm"
              style={{
                borderColor: "rgba(0, 0, 0, 0.20)",
              }}
            />
          </div>
        </div>

        <div className="relative flex flex-col w-full gap-2">
          <div className="flex items-center gap-3">
            <label
              htmlFor="paymentFrequency"
              className="text-sm font-semibold leading-normal"
            >
              Payment Frequency *
            </label>
            {formProps.errors.paymentFrequency && (
              <p className="text-sm text-red-500">
                {formProps.errors.paymentFrequency}
              </p>
            )}
          </div>
          <select
            name="paymentFrequency"
            id="paymentFrequency"
            value={formProps.values.paymentFrequency}
            onBlur={formProps.handleBlur}
            onChange={formProps.handleChange}
            className="w-full bg-transparent border outline-gray-400 rounded-lg p-3 text-sm appearance-none"
            style={{
              borderColor: "rgba(0, 0, 0, 0.20)",
            }}
          >
            <option className="w-full max-w-full" value="Monthly">
              Monthly
            </option>
            <option value="Bi-weekly">Bi-weekly</option>
            <option value="Weekly">Weekly</option>
          </select>
          <div className="absolute top-[70%] right-4 transform -translate-y-1/2 pointer-events-none text-blue-600 text-2xl ">
            <img src={dropdownarrow} alt="" />
          </div>
        </div>

        <div>
          <Button
            isLoading={formProps.isSubmitting || isUpdating}
            type="primary"
            buttonType="submit"
            disabled={!formProps.isValid || formProps.isSubmitting}
            size="large"
          >
            {hasChanges ? "Save and Continue" : "Continue"}
          </Button>
        </div>
      </CustomForm>
    </div>
  );
};

export default FormThree;
