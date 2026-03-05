import { useState } from "react";
import ConceptMenu from "./components/ConceptMenu";
import ConceptViewer from "./components/ConceptViewer";

import JSXExample from "./concepts/01-jsx/JSXExample";
import ComponentExample from "./concepts/02-components/ComponentExample";

function App() {
  const concepts = [
    { id: "jsx", name: "JSX", component: JSXExample },
    { id: "components", name: "Components", component: ComponentExample },
  ];

  const [selectedConcept, setSelectedConcept] = useState(null);

  const currentConcept = concepts.find((c) => c.id === selectedConcept);

  return (
    <div style={{ display: "flex", gap: "40px", padding: "20px" }}>
      <ConceptMenu concepts={concepts} onSelect={setSelectedConcept} />

      <ConceptViewer Component={currentConcept?.component} />
    </div>
  );
}

export default App;