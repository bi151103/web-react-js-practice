export default function AnotherComponent({
  children,
  func,
  defaultValue = 200,
}) {
  return (
    <>
      <h1>Another component | Similar to ng-content in Angular</h1>
      {children}
      <div>End of another component {defaultValue}</div>
      {func()}
    </>
  );
}
