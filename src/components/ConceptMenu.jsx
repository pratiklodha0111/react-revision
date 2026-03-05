// ConceptMenu component
// This component displays a list of available React concepts.
// When a user clicks a concept button, it notifies the parent (App)
// which concept should be displayed.

function ConceptMenu({ concepts, onSelect }) {

  return (
    <div>

      {/* Sidebar Title */}
      <h2>Concepts</h2>

      {/* 
        Loop through the concepts array and create a button for each concept.
        concepts.map() returns a new array of JSX elements.
      */}
      {concepts.map((concept) => (

        <button
          key={concept.id} // unique key required by React when rendering lists

          // When button is clicked, call onSelect() from parent
          // and pass the concept id
          onClick={() => onSelect(concept.id)}

          // Simple styling for layout
          style={{ display: "block", margin: "5px" }}
        >
          {concept.name}
        </button>

      ))}

    </div>
  );
}

export default ConceptMenu;