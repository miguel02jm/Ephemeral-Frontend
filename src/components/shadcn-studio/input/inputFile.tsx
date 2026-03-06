import { useId } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface InputFileProps extends React.ComponentProps<typeof Input> {
  label?: string;
}

const InputFile = ({ label, id: externalId, ...props }: InputFileProps) => {
  const generatedId = useId();
  const id = externalId ?? generatedId;

  return (
    <div className="w-full space-y-2">
      {label && <Label htmlFor={id}>{label}</Label>}
      <Input
        id={id}
        type="file"
        className="text-muted-foreground file:border-input file:text-foreground p-0 pr-3 italic file:mr-3 file:h-full file:border-0 file:border-r file:border-solid file:bg-transparent file:px-3 file:text-sm file:font-medium file:not-italic"
        {...props}
      />
    </div>
  );
};

export default InputFile;
