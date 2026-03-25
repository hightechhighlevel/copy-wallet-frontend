import logo from './logo.svg';
import './App.css';
import EnhancedTable from './components/table';
import { Typography } from '@mui/material';

function App() {
  return (
    <div className="App">
      <Typography variant='h1' component={'h2'} > Wallet Discovery </Typography>
      <EnhancedTable />
    </div>
  );
}

export default App;
