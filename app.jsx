// Root mount
const { useState: useStateApp } = React;

function App() {
  const [openCase, setOpenCase] = useStateApp(null);

  return (
    <React.Fragment>
      <Nav />
      <Hero />
      <Marquee />
      <Metrics />
      <Cases onOpen={setOpenCase} />
      <Recognition />
      <Workflow />
      <Timeline />
      <Stack />
      <Contact />
      <Agent />
      {openCase && <CaseModal data={openCase} onClose={() => setOpenCase(null)} />}
    </React.Fragment>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
