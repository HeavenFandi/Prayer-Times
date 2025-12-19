import MainContent from "./components/MainContent";
import Container from "@mui/material/Container";
import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material";
const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});
function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            width: "100vw",
          }}
        >
          <Container>
            <MainContent />
          </Container>
        </div>
      </ThemeProvider>
    </>
  );
}

export default App;
