// export default function ButtonComponent(props: { text: string }) {
//   return (
//     <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded">
//       {props.text}
//     </button>
//   );
// }

// export default function ButtonComponent({
//   content = "click me",
// }: {
//   content?: string;
// }) {
//   return (
//     <button className="bg-green-400 hover:bg-white hover:text-black text-white font-bold py-4 px-20 rounded m-2 ">
//       {content}
//     </button>
//   );
// }

type ButtonStyle = {
  name?: string;
  backgroundColor: string;
};
export default function ButtonComponent({
  name = "click me",
  backgroundColor,
}: ButtonStyle) {
  return (
    <button
      style={{ backgroundColor: backgroundColor }}
      className="hover:bg-white hover:text-black text-white font-bold py-4 px-20 rounded m-2 "
    >
      {name}
    </button>
  );
}
