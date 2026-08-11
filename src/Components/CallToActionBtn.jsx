export default function ButtonPrimaryCall({
  type = "primary",
  children,
  disabled,
  to,
}) {
  const className =
    type === "primary"
      ? "p-3 rounded-lg border hover:bg-white duration-700 ease-in-out hover:text-secondary bg-secondary text-white font-semibold border-gray-200 flex justify-center items-center"
      : "p-3 rounded-lg border hover:bg-secondary hover:text-white duration-700 ease-in-out bg-white text-secondary font-semibold border-gray-200 flex justify-center items-center";

  return (
    <a href={to} className={className}>
      {children}
    </a>
  );
}
