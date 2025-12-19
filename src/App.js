import { useState, useEffect } from 'react';
import './App.css';
import Swal from "sweetalert2"
import WelcomeMsg from './components/Welcome';
import Header from './components/Header';
import Footer from './components/Footer';
import Greeting from './components/Greeting';
import Counter from './components/Counter';
import Toggle from './components/Toggle';
import LiveInput from './components/LiveInput';
import List from './components/FruitList';
import ThingsTodo from './components/ArrayItem';
import LoginForm from './components/Login';

function App() {

  const [page, setPage] = useState("greeting");
  const [name, setName] = useState("");
  const fruitList = ["Apple 🍎", "Grapes 🍇" ,"Mango 🥭" , "Banana 🍌","Peach 🍑"];

  useEffect(() => {
    if (!name) {
      Swal.fire({
        title: "Enter your name",
        input: "text",
        inputPlaceholder: "Your name",
        confirmButtonText: "Submit",
        allowOutsideClick: false,
      }).then((result) => {
        if (result.isConfirmed) {
          setName(result.value);
        }
      });
    }
  }, [name]);
  return (
    <div className="App">
      <WelcomeMsg />
      <Header setPage={setPage} />
      <main>
        {page === "greeting" && <Greeting name={name} />}
        {page === "counter" && <Counter />}
        {page === "toggle" && <Toggle />}
        {page === "input" && <LiveInput/>}
        {page === "list" &&  <List items ={fruitList} />}
        { page === "array" && <ThingsTodo/>}
        {page === "login" && <LoginForm/>}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
