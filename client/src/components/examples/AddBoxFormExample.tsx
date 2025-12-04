import { AddBoxForm } from "../AddBoxForm";

export default function AddBoxFormExample() {
  return (
    <AddBoxForm
      onSubmit={(data) => console.log("Add box:", data)}
      isLoading={false}
    />
  );
}
