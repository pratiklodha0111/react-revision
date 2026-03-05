// ConceptViewer component
// This component receives a React component as a prop
// and renders it dynamically.

function ConceptViewer({ Component }) {

  // If no concept is selected yet
  // show a default message
  if (!Component) {
    return <p>Select a concept to start learning.</p>;
  }

  return (
    <div>

      {/* Section title */}
      <h2>Concept Output</h2>

      {/* 
        Render the selected concept dynamically.
        Example: JSXExample, ComponentExample etc.
      */}
      <Component />

    </div>
  );
}

export default ConceptViewer;