// ProtectedProfile.js
import Profile from "./Profilee";
import WithAuth from "./Withauth";
import withLoading from "./withLoading";

const ProtectedProfile = WithAuth(withLoading(Profile));

export default ProtectedProfile;
