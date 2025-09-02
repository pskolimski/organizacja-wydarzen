import { useData } from "./context/DataContext";

export default function App() {
  const {events, setEvents} = useData();

  return (
    <div>App</div>
  )
}
