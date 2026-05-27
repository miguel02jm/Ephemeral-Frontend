import { Textarea } from "@/components/ui/textarea";

interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  ref?: React.Ref<HTMLTextAreaElement>;
}

export default function TextArea({
  className,
  ref,
  ...props
}: TextAreaProps) {
  return <Textarea ref={ref} className={className} {...props} />;
}
