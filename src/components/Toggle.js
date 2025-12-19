import { useState } from "react";
function Toggle() {
    const [text, setText] = useState(false);
    function toggletext() {
        setText(!text);
    }
    return (
        <div className="toggle-container">
            <button className="toggle-btn" onClick={toggletext}>
                {text ? "Hide text" : "Show text"}
            </button>
            {text && <p  className="toggle-text">Toggle Text is a common user interface (UI) concept that refers to the ability to switch a piece of text between two states — visible and hidden — using the same control, usually a button. Instead of permanently showing text on the screen, toggle text allows the interface to be cleaner and more interactive by displaying information only when the user wants to see it. When the user clicks the button for the first time, the text appears; when the same button is clicked again, the text disappears. This back-and-forth switching behavior is what we call toggling. The important idea behind toggle text is that the system remembers the current state of the text (whether it is shown or hidden) and then changes that state on every interaction.</p>}
        </div>
    );
}
export default Toggle;