import { HiArrowRightOnRectangle } from "react-icons/hi2";
import ButtonIcon from "../../ui/ButtonIcon";
import { useLogout } from "./useLogout";
import SpinnerMini from "../../ui/SpinnerMini";

const Logout = () => {
  const { logout, isLoading } = useLogout();

  return (
    <div>
      <ButtonIcon disabled={isLoading} onClick={logout}>
        {isLoading ? <SpinnerMini /> : <HiArrowRightOnRectangle />}
      </ButtonIcon>
    </div>
  );
};

export default Logout;
