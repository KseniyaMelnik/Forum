import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input } from '@shared/ui';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';

import type { EditAccountFormValues } from './../model';
import { editAccountSchema } from './../model';

interface EditUserFormProps {
  defaultValues: EditAccountFormValues;
  onSubmit: SubmitHandler<EditAccountFormValues>;
  onCancel?: () => void;
}

export const EditAccountForm = ({ defaultValues, onSubmit, onCancel }: EditUserFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EditAccountFormValues>({
    resolver: zodResolver(editAccountSchema),
    defaultValues,
  });

  return (
    <form className="space-y-2" onSubmit={handleSubmit(onSubmit)}>
      <Input
        label="First name"
        placeholder="First name"
        error={errors.firstName?.message}
        {...register('firstName', { required: 'First name is required' })}
      />

      <Input
        label="Last name"
        placeholder="Last name"
        error={errors.lastName?.message}
        {...register('lastName', { required: 'Last name is required' })}
      />

      <Input
        label="Email"
        placeholder="Email"
        error={errors.email?.message}
        {...register('email')}
      />

      <Input
        label="Phone"
        placeholder="Phone"
        error={errors.phone?.message}
        {...register('phone')}
      />

      <Input
        label="Country"
        placeholder="Country"
        error={errors.address?.country?.message}
        {...register('address.country')}
      />

      <Input
        label="City"
        placeholder="City"
        error={errors.address?.city?.message}
        {...register('address.city')}
      />

      <div className="flex flex-col sm:flex-row justify-between gap-2">
        <Button variant="secondary" type="submit">
          Save
        </Button>
        {onCancel && (
          <Button variant="secondary" type="button" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};
