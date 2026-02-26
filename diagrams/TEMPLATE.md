# Mermaid Diagram Template

Copy this template to create your own diagram. Just replace the content with your own Mermaid syntax.

## Flowchart Template
```mermaid
flowchart TD
    Start[Start] --> Process[Process Step]
    Process --> Decision{Decision?}
    Decision -->|Yes| ActionA[Action A]
    Decision -->|No| ActionB[Action B]
    ActionA --> End[End]
    ActionB --> End
```

## Sequence Diagram Template
```mermaid
sequenceDiagram
    participant A as Actor A
    participant B as Actor B
    participant C as Actor C
    
    A->>B: Request
    B->>C: Forward Request
    C-->>B: Response
    B-->>A: Final Response
```

## Class Diagram Template
```mermaid
classDiagram
    class BaseClass {
        +String property
        +method()
    }
    class ChildClass {
        +String childProperty
        +childMethod()
    }
    BaseClass <|-- ChildClass
```

## State Diagram Template
```mermaid
stateDiagram-v2
    [*] --> StateA
    StateA --> StateB: Transition
    StateB --> StateC: Transition
    StateC --> [*]
```

For more templates and syntax, visit: https://mermaid.js.org/
