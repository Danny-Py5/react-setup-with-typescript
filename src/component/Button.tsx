import React from "react";
// type ButtonButtonProp = {
//   px: number;
//   style: string | "solid";
//   color: string | "red";
// };

// interface ButtonProps {
//   bgc?: string | "black";
//   color?: string | "white";
//   border: ButtonButtonProp;
//   text: string | "Click";
// }

// type ButtonProps = {
//   children: React.ReactNode;
//   text: string;
// };

// export default function Button({ text, children }: ButtonProps) {
//   return (
//     <button>
//       {children} + {text}
//     </button>
//   );
// }

// type ButtonProps = React.ComponentPropsWithoutRef<"button">; // this allows us to get and set any of from all the properties available for button

// export default function Button({ type }: ButtonProps) {
//   return (
//     <button type={type} autoFocus>
//       Click now
//     </button>
//   );
// }

// // using passed setterFunction (despatchFrunction) and the value
// type ButtonProps = {
//   setCount: React.Dispatch<React.SetStateAction<number>>;
//   count: number;
// };

// export default function Button({ setCount, count }: ButtonProps) {
//   return (
//     <button onClick={() => setCount((current) => (current += 1))}>
//       Clicked {count} time{count > 1 ? "s" : ""}
//     </button>
//   );
// }

// using passed setterFunction (despatchFrunction) and the value
type ButtonProps = {
  setCount: React.Dispatch<React.SetStateAction<number>>;
  count: number;
};

export default function Button({ setCount, count }: ButtonProps) {
  return (
    <button onClick={() => setCount((current) => (current += 1))}>
      Clicked {count} time{count > 1 ? "s" : ""}
    </button>
  );
}
