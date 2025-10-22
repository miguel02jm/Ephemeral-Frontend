import { useUserStore } from "../stores/userStore";
import defaultBanner from "../assets/images/defaultBanner.jpg";

interface HeaderPictureProps {
  imgClassName?: string;
}

export default function HeaderPicture({ imgClassName }: HeaderPictureProps) {
  const user = useUserStore((state) => state.user);

  return (
    <div>
      {user?.header_image ? (
        <img
          src={`http://localhost:8000/uploads/${user?.header_image}`}
          alt="Profile"
          className={imgClassName}
        />
      ) : (
        <img src={defaultBanner} alt="Profile" className={imgClassName} />
      )}
    </div>
  );
}
