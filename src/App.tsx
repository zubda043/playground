import { useState } from "react";
import { Modal } from "./components/Modal";
import { Tabs } from "./components/Tabs";
import { Disclosure } from "./components/Disclosure";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "system-ui, sans-serif",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <h1>Accessible Components Playground</h1>
      <p>Sirf keyboard se test karo (Tab, Escape, Arrow keys)</p>

      {/* ========== 1. Modal ========== */}
      <section style={{ marginBottom: "50px" }}>
        <h2>1. Modal Dialog</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          style={{ padding: "10px 20px", cursor: "pointer" }}
        >
          Open Modal
        </button>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Accessible Modal Example"
        >
          <p>Yeh modal focus trap karta hai.</p>
          <p>Escape dabao ya Close button dabao.</p>
          <button style={{ marginRight: "10px" }}>Focusable Button 1</button>
          <button>Focusable Button 2</button>
        </Modal>
      </section>

      {/* ========== 2. Tabs ========== */}
      <section style={{ marginBottom: "50px" }}>
        <h2>2. Tabs</h2>
        <Tabs
          tabs={[
            {
              id: "one",
              label: "Tab One",
              content: <p>Yeh Tab One ka content hai.</p>,
            },
            {
              id: "two",
              label: "Tab Two",
              content: (
                <p>Yeh Tab Two ka content hai. Arrow keys se switch karo.</p>
              ),
            },
            {
              id: "three",
              label: "Tab Three",
              content: <p>Yeh Tab Three ka content hai.</p>,
            },
          ]}
        />
      </section>

      {/* ========== 3. Disclosure ========== */}
      <section>
        <h2>3. Disclosure</h2>
        <Disclosure title="Accessibility kya hai?">
          <p>
            Accessibility ka matlab hai websites ko aise banana ke har koi
            (disabled log bhi) asani se use kar saken.
          </p>
        </Disclosure>

        <Disclosure title="ARIA patterns kyun zaroori hain?">
          <p>
            ARIA patterns se keyboard navigation aur screen reader behavior
            consistent rehta hai.
          </p>
        </Disclosure>

        <Disclosure title="Focus management kyun important hai?" defaultOpen>
          <p>
            Modal band hone ke baad focus wapas sahi jagah pe jana chahiye,
            warna user confuse ho jata hai.
          </p>
        </Disclosure>
      </section>
    </div>
  );
}

export default App;