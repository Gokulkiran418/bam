import { useDebouncedCallback } from 'use-debounce';
import SoftInput, { ISoftInputPros } from '@/components/SoftInput';
interface DebounceProps {
  input: ISoftInputPros;
  wait?: number;
}
export const Debounce = ({ input, wait = 100 }: DebounceProps) => {
  const debounced = useDebouncedCallback((value) => {
    if (input.onChange) input.onChange(value);
  }, wait);
  return <SoftInput {...input} onChange={(e: Event) => debounced(e)} />;
};