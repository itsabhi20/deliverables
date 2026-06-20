import './App.css'
import { FocusableSearchPanel } from './components/FocusableSearchPanel';
import SimulatedUserLoader from './components/SimulatedUserLoader';
import DebouncedUserSearch from "./components/DebouncedUserSearch";
import StudentSummary from "./components/StudentSummary";
import TaskBoard from './components/TaskBoard';
import UserDirectory from './components/UserDirectory';
import {WindowShortcutHint} from "./components/WindowShoortcutHint";
import { StaleSafeAsyncDemo } from "./components/StaleSafeAsyncDemo";
import { MemoizedListDemo } from "./components/MemoizedListDemo";
import { ResizeObserverDemo } from "./components/ResizeObserverDemo";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <StudentSummary />
      <TaskBoard/>
      <UserDirectory/>
      <SimulatedUserLoader/>
      <FocusableSearchPanel/>
        <DebouncedUserSearch />
        <h1>Window Event Listener Demo</h1>
        <WindowShortcutHint/>
        <StaleSafeAsyncDemo/>
          <ResizeObserverDemo />

        <MemoizedListDemo/>

    </div>
  );
}


export default App
