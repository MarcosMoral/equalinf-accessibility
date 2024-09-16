import { Button, Paper, Typography } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";
import { FormInputText } from "./components/form-components/FormInputText";
import { FormInputRadio } from "./components/form-components/FormInputRadio";
import { FormInputDropdown } from "./components/form-components/FormInputDropdown";
import { FormInputMultiCheckbox } from "./components/form-components/FormInputMultiCheckbox";


const defaultValues = {
  textValue: "",
  radioValue: "",
  checkboxValue: [],
  dropdownValue: "",
};
export const FormDemo = () => {
  const methods = useForm({ defaultValues: defaultValues });
  const { handleSubmit, reset, control, setValue, watch } = methods;
  const onSubmit = (data) => console.log(data);

  return (
    <Paper // REAJUSTAR A DIMENSIONES NECESARIAS
      style={{
        display: "grid",
        gridRowGap: "20px",
        padding: "20px",
        margin: "10px 300px",
      }}                      
    >
      <Typography variant="h6"> TITULO </Typography>

      <FormInputText 
        name="textValue" 
        control={control} 
        label="Text Input" 
      />

      <FormInputRadio
        name={"radioValue"}
        control={control}
        label={"Radio Input"}
      />

      <FormInputDropdown
        name="dropdownValue"
        control={control}
        label="Dropdown Input"
      />
      
      <FormInputMultiCheckbox
        control={control}
        setValue={setValue}
        name={"checkboxValue"}
        label={"Checkbox Input"}
      />

      <Button onClick={handleSubmit(onSubmit)} variant={"contained"}>
        {" "}
        Submit{" "}
      </Button>
      <Button onClick={() => reset()} variant={"outlined"}>
        {" "}
        Reset{" "}
      </Button>
    </Paper>
  );
};
