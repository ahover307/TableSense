import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';

type BooleanInputProps = {
  name: string;
  value: boolean;
  onChange: (value: boolean) => void;
  className?: string;
  label?: string;
};

export function BooleanInput(props: BooleanInputProps) {
  return (
    <div className={cn('max-w-sm flex flex-row align-middle', props.className)}>
      <Checkbox id={props.name} checked={props.value} onCheckedChange={props.onChange} />
      {props.label && (
        <Label className={'ml-2'} htmlFor={props.name}>
          {props.label}
        </Label>
      )}
    </div>
  );
}
