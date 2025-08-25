import { Button, Card, Input, Textarea } from '@shared/ui';

import { useCreatePostForm } from './../model';

export const CreatePostForm = () => {
  const { handleSubmit, onSubmit, errors, register } = useCreatePostForm();
  return (
    <Card className="bg-gray-900 space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">Create new post</h2>
        <p className="text-gray-300 text-sm">Share your thoughts with the community</p>
      </div>

      <div className="space-y-4">
        <Input
          label="Title"
          placeholder="Title"
          {...register('title')}
          error={errors.title?.message}
        />

        <Textarea
          label="Post text"
          placeholder="Write your post text here"
          {...register('body')}
          error={errors.body?.message}
          rows={10}
        />

        <div className="space-y-1">
          <Input
            label="Tags"
            placeholder="Enter 1–5 tags, separated by commas (e.g., react, ui, hooks)"
            {...register('tags')}
            error={errors.tags?.message}
          />
          <p className="text-xs text-gray-400">
            Use commas to separate tags. Minimum 1, maximum 5.
          </p>
        </div>
      </div>

      <div className="flex justify-end">
        <Button variant="secondary" onClick={handleSubmit(onSubmit)}>
          Create post
        </Button>
      </div>
    </Card>
  );
};
