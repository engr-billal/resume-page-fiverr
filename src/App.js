import { Route, BrowserRouter as Router, Switch } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import ResumePage from './pages/resumePage'
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

function App() {
	return (
		<div className="App">
			<Router>
				<Header />
				<Switch>
					<Route path="/" component={ResumePage} />
				</Switch>
			</Router>
		</div>
	)
}

export default App;
