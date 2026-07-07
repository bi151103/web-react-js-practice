export default function ChildChildComponent({ childComp, obj, arr }) {
  return (
    <>
      <h1>Child Child Component | Pass component as a property</h1>
      {childComp} {obj.firstProp}
      <div>
        List:
        <ul>
          {arr
            .filter((item) => !item.displayed)
            .map((item) => {
              return item.displayed ? (
                <li key={item.id}>Item: {item.value}</li>
              ) : (
                <li key={item.id}>No item</li>
              );
            })}
        </ul>
      </div>
      <div>End of child child component</div>
    </>
  );
}
