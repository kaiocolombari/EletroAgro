import { Colors } from "react-native/Libraries/NewAppScreen";
import Routes from "./src/routes/Routes";
import { Provider as PaperProvider } from 'react-native-paper';

export default function App() {
  return (
    <PaperProvider> 
      <Routes/>
    </PaperProvider>
  );
}
