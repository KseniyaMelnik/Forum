import type { IComment } from './../model';

export const CommentCard = ({ body, user }: IComment) => {
  return (
    <div>
      <p className={'text-blue-400'}>{user.fullName} </p>
      <p>{body}</p>
    </div>
  );
};
