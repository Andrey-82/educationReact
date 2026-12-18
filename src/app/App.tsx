import { Provider } from 'react-redux';
import { store } from './store/store.ts';
import { TaskPage } from 'pages/tasks/ui/TaskPage.tsx';
import './App.css';

function App() {
    return (
        <Provider store={store}>
            <TaskPage />
        </Provider>
    );
}

export default App
