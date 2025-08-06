import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChangeEvent, HTMLInputTypeAttribute, useCallback, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { useDebouncedCallback } from 'use-debounce';

type TextInputProps = {
  name: string;
  description?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  inputClassName?: string;
  label?: string;
  placeholder?: string;
  type?: HTMLInputTypeAttribute;
  isRequired?: boolean;
  errorText?: string;
};

export function TextInput(props: TextInputProps) {
  const [textValue, setTextValue] = useState(props.value ?? '');

  const debounced = useDebouncedCallback(
    useCallback(
      (value) => {
        props.onChange(value);
      },
      [props],
    ), // Prevents the useCallback from becoming stale
    300,
    { maxWait: 2000 },
  );

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    // Immediately update the internal state
    setTextValue(event.target.value);
    // Trigger a debounced change event to the parent.
    // Prevents excessive re-renders as the user is typing - performance consideration
    debounced(event.target.value);
  }

  useEffect(() => {
    setTextValue(props.value ?? '');
  }, [props.value]);

  return (
    <div className={cn('max-w-sm', props.className)}>
      {props.label || props.isRequired ? (
        <div className={'flex flex-row items-center mb-1'}>
          {props.label && <Label htmlFor={props.name}>{props.label}</Label>}
          {props.isRequired && <div className={'ml-2 text-red-500'}>*</div>}
        </div>
      ) : null}
      {props.description && <div className={'text-sm text-subtext mb-2'}>{props.description}</div>}
      <Input
        id={props.name}
        className={props.inputClassName}
        type={props.type}
        placeholder={props.placeholder}
        onChange={handleChange}
        value={textValue}
      />
      {props.errorText && <div className={'text-red-500'}>{props.errorText}</div>}
    </div>
  );
}
