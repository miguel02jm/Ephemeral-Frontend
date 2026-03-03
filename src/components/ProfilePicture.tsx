import { useUserStore } from "../features/auth/store/userStore";
import clsx from "clsx";

interface ProfilePictureProps {
  containerClassName?: string;
  imgClassName?: string;
}

export default function ProfilePicture({
  containerClassName,
  imgClassName,
}: ProfilePictureProps) {
  const user = useUserStore((state) => state.user);
  const firstLetterUsername = user?.username.charAt(0) || "?";
  const placeholderUrl = `https://placehold.co/150x150/1a1a1a/ffffff?text=${firstLetterUsername.toUpperCase()}`;

  return (
    <div className={containerClassName}>
      {user?.profile_picture_url ? (
        <img
          src={user.profile_picture_url}
          alt="Cover"
          className={clsx("rounded-full", imgClassName)}
        />
      ) : (
        <img
          src={placeholderUrl}
          alt="Profile"
          className={clsx("rounded-full", imgClassName)}
        />
      )}
    </div>
  );
}
