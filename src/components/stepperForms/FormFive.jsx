import SignatureCanvas from "react-signature-canvas";
import { useRef } from "react";
import useUploadSignature from "../../features/contracts/useUploadSignature";
import Button from "../Button";
import CustomForm from "../../ui/CustomForm";

const FormFive = ({ formProps, nextStep }) => {
  const { uploadSignature, sendingForm } = useUploadSignature();
  const sigCanvas = useRef(null);

  const saveSignature = () => {
    const canvas = sigCanvas.current.getCanvas();
    canvas.toBlob((blob) => {
      const signatureFile = new File([blob], "signature.png", { type: "image/png" });
      formProps.setFieldValue("signature", signatureFile);
    }, "image/png");
  };

  const clearSignature = () => {
    sigCanvas.current.clear();
    formProps.setFieldValue("signature", null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("signature", formProps.values.signature);

    uploadSignature(formData, {
      onSuccess: () => {
        nextStep();
      },
    });
  };

  return (
    <div className="overflow-hidden">
      <div className="text-lg font-semibold leading-normal mb-6 xl:text-2xl xl:mb-[32px]">
        Sign Signature
      </div>

      <div className="bg-gray-50 h-[202px]">
        <SignatureCanvas
          ref={sigCanvas}
          onBegin={() => console.log("started")}
          onEnd={() => {
            saveSignature();
            console.log("ended");
          }}
          canvasProps={{
            color: "white",
            className: "mx-auto",
            width: 400,
            height: 202,
          }}
        />

        <div className="flex justify-end my-4">
          <button onClick={clearSignature}>Clear</button>
        </div>
      </div>

      <CustomForm onSubmit={handleSubmit}>
        <div className="mt-[50px] xl:mb-[66px] lg:flex lg:justify-center">
          <div>
            <Button
              buttonType="submit"
              disabled={
                formProps.isSubmitting ||
                sendingForm ||
                !formProps.isValid ||
                !formProps.values.signature
              }
              isLoading={sendingForm}
              type="primary"
            >
              Use Signature
            </Button>
          </div>
        </div>
      </CustomForm>
    </div>
  );
};

export default FormFive;
