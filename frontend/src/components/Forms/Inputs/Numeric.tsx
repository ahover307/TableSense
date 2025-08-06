import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { ChangeEvent, useCallback, useState } from 'react';
import { useDebouncedCallback } from 'use-debounce';

type NumberInputProps = {
  name: string;
  value: number;
  onChange: (e: number) => void;
  parseFloat?: boolean;
  label?: string;
  className?: string;
  placeholder?: number;
};

export function NumberInput(props: NumberInputProps) {
  const [numberValue, setNumberValue] = useState(props.value);

  const debounced = useDebouncedCallback(
    useCallback(
      (value: number) => {
        props.onChange(value);
      },
      [props],
    ), // Prevents the useCallback from becoming stale
    300,
    { maxWait: 2000 },
  );

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const value = props.parseFloat ? parseFloat(event.target.value) : parseInt(event.target.value);

    // Immediately update the internal state
    setNumberValue(value);
    // Trigger a debounced change event to the parent.
    // Prevents excessive re-renders as the user is typing - performance consideration
    debounced(value);
  }

  return (
    <div className={cn('max-w-sm', props.className)}>
      {props.label && <Label htmlFor={props.name}>{props.label}</Label>}
      <Input
        id={props.name}
        type={'number'}
        placeholder={props.placeholder?.toString()}
        onChange={handleChange}
        value={numberValue ?? ''}
      />
    </div>
  );
}
