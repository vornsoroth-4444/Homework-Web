// import ButtonStateComponent from "./components/buttonStateComponent";
import ButtonStateComponent from "../components/button-state-component";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Hello, World!</h1>

      {/* <ButtonComponent text="button 1" />
      <ButtonComponent text="button 2" />
      <ButtonComponent text="button 3" />
      <ButtonComponent text="button 4" /> */}

      {/* <ButtonComponent name="button 1" backgroundColor="green" />
      <ButtonComponent name="button 2" backgroundColor="blue" /> */}

      <ButtonStateComponent />
    </div>
  );
}
