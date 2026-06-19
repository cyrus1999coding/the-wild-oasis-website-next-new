import { signInAction } from "../_lib/actions";

import GptSignInButtonUI from "@/app/_components/GptSignInButtonUI";

function SignInButton() {
  return (
    <form action={signInAction}>
      <GptSignInButtonUI />
    </form>
  );
}
// function SignInButton() {
//   return (
//     <form action={signInAction}>
//       <Button
//         type="submit"
//         variant="outlined"
//         startIcon={
//           <img
//             src="https://authjs.dev/img/providers/google.svg"
//             alt="Google logo"
//             width={24}
//             height={24}
//           />
//         }
//       >
//         Continue with Google
//       </Button>
//     </form>
//   );
// }

// function SignInButton() {
//   return (
//     <form action={signInAction}>
//       <button className="cursor-pointer flex items-center gap-6 text-lg border border-primary-300 px-10 py-4 font-medium">
//         <img
//           src="https://authjs.dev/img/providers/google.svg"
//           alt="Google logo"
//           height="24"
//           width="24"
//         />
//         <span>Continue with Google</span>
//       </button>
//     </form>
//   );
// }

export default SignInButton;
