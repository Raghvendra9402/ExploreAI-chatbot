import TextAreaForm from "./textarea-form";

export default function Chat() {
  return (
    <div className="mx-auto">
      <div className="flex flex-col gap-2 items-center">
        <h1 className="text-3xl font-extrabold font-sans max-w-prose text-center">
          Which city do you want to explore Today?
        </h1>
        <p className="text-xs text-slate-500 max-w-prose text-center">
          Just write the name of the city and it will find the best places of
          it.
        </p>
      </div>

      <TextAreaForm />
    </div>
  );
}
