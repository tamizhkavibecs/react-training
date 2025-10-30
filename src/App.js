
import './App.css';
// import Child1 from './components/Child1';
// import Child2 from './components/Child2';
// import ContextApi from './components/ContextApi';
// import Parent from './components/Parent';
import ControlledComp from './components/ControlledComp';
import ReactHookFormComp from './components/ReactHookFormComp';
import UnControlledComp from './components/UnControlledComp';


function App() {
  const customer1 = {
    name: "Tamizh",
    age: 24,
    designation: "software Engineer"
  }
  const customer2 = {
    name: "Kavi",
    age: 25,
    designation: "software Testing"
  }
  return (
    <div className="App">
      {/* <Child1 customer={customer1} />
      <Child2 customer={customer2} />
      <Parent />
      <ContextApi /> */}
      <ControlledComp />
      <UnControlledComp />
      {/* <ReactHookFormComp /> */}

    </div>
  );
}

export default App;
