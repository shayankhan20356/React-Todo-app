export function Tabs(props) {
  const { todos, selectedTab, setselectedTab } = props;
  const tabs = ["ALL", "OPEN", "COMPLETED"];

  return (
    <nav className="Tab-container">
      {tabs.map((tab, tabIndex) => {
        let numOfTasks = 0;

        if (tab === "ALL") {
          numOfTasks = todos.length;
        } else if (tab === "OPEN") {
          numOfTasks = todos.filter(val => !val.completed).length;
        } else if (tab === "COMPLETED") {
          numOfTasks = todos.filter(val => val.completed).length;
        }

        return (
          <button
            key={tabIndex}
            onClick={() => setselectedTab(tab)}
            className={"tab-button " + (tab === selectedTab ? "tab-selected" : "")}
          >
            <h4>
              {tab} <span>({numOfTasks})</span>
            </h4>
          </button>
        );
      })}
      <hr />
    </nav>
  );
}
