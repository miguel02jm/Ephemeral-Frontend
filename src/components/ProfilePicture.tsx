import clsx from "clsx";
import { useCurrentUserQuery } from "@/features/auth/api/index";

interface ProfilePictureProps {
  containerClassName?: string;
  imgClassName?: string;
}

export default function ProfilePicture({
  containerClassName,
  imgClassName,
}: ProfilePictureProps) {
  const { data: user } = useCurrentUserQuery();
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
