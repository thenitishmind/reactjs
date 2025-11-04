# React.js Complete Guide - Interview Preparation

## Table of Contents
1. [Introduction to React](#introduction-to-react)
2. [Core Concepts](#core-concepts)
3. [JSX (JavaScript XML)](#jsx-javascript-xml)
4. [Components](#components)
5. [Props and State](#props-and-state)
6. [React Hooks](#react-hooks)
7. [Lifecycle Methods](#lifecycle-methods)
8. [Event Handling](#event-handling)
9. [Conditional Rendering](#conditional-rendering)
10. [Lists and Keys](#lists-and-keys)
11. [Forms and Controlled Components](#forms-and-controlled-components)
12. [React Router](#react-router)
13. [Performance Optimization](#performance-optimization)
14. [Common Interview Questions](#common-interview-questions)

---

## Introduction to React

### What is React?

React is an open-source JavaScript library developed by Facebook (now Meta) for building user interfaces, particularly web applications. It allows developers to create reusable UI components and manage application state efficiently.

**Key Characteristics:**
- **Declarative**: Describe what the UI should look like, React handles the how
- **Component-Based**: Build encapsulated components that manage their own state
- **Learn Once, Write Anywhere**: React can be used for web, mobile (React Native), and desktop applications
- **Virtual DOM**: React uses a virtual DOM for efficient updates

### Why React?

1. **Reusability**: Components can be reused across the application
2. **Performance**: Virtual DOM minimizes direct DOM manipulation
3. **Large Community**: Extensive ecosystem and support
4. **Developer Experience**: Great tools and debugging capabilities
5. **Unidirectional Data Flow**: Predictable state management

---

## Core Concepts

### Virtual DOM

The Virtual DOM is a JavaScript representation of the real DOM. When state changes, React creates a new Virtual DOM tree, compares it with the previous one (diffing), and updates only the changed parts in the real DOM (reconciliation).

**Benefits:**
- Faster updates
- Batched updates for better performance
- Cross-browser compatibility

### Reconciliation

Reconciliation is React's algorithm for diffing one tree with another to determine which parts need to be changed. React uses a heuristic O(n) algorithm based on two assumptions:
1. Two elements of different types will produce different trees
2. Developers can hint at which child elements may be stable across renders with a `key` prop

---

## JSX (JavaScript XML)

JSX is a syntax extension that allows you to write HTML-like code in JavaScript.

```javascript
// JSX Syntax
const element = <h1>Hello, World!</h1>;

// Without JSX (what React actually uses)
const element = React.createElement('h1', null, 'Hello, World!');
```

### JSX Rules:

1. **Must return a single root element** (or use React Fragment)
2. **Use camelCase for attributes** (`className` instead of `class`, `onClick` instead of `onclick`)
3. **Self-closing tags** must have a slash (`<br />`)
4. **Embed JavaScript expressions** using `{}`

```javascript
const name = "John";
const element = (
  <>
    <h1>Hello, {name}!</h1>
    <p>2 + 2 = {2 + 2}</p>
  </>
);
```

---

## Components

Components are the building blocks of React applications. They are JavaScript functions or classes that return JSX.

### Functional Components (Recommended)

```javascript
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Arrow function syntax
const Welcome = (props) => {
  return <h1>Hello, {props.name}!</h1>;
};
```

### Class Components

```javascript
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}
```

**Functional components are preferred** because:
- Simpler syntax
- Better performance
- Easier to test
- Hooks make state management easier

---

## Props and State

### Props (Properties)

Props are read-only data passed from parent to child components. They are immutable and should not be modified by the child component.

```javascript
// Parent Component
function App() {
  return <Child name="React" age={10} />;
}

// Child Component
function Child(props) {
  return (
    <div>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
    </div>
  );
}

// Destructuring props
function Child({ name, age }) {
  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}
```

### State

State is data that can change over time and belongs to a component. When state changes, the component re-renders.

```javascript
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

**Key Points:**
- State is local to the component
- State updates trigger re-renders
- Never mutate state directly
- Use `setState` or state setter functions

---

## React Hooks

Hooks are functions that let you "hook into" React features from functional components.

### useState

Manages component state.

```javascript
const [state, setState] = useState(initialValue);
```

### useEffect

Performs side effects (API calls, subscriptions, etc.) after render.

```javascript
useEffect(() => {
  // Effect code
  return () => {
    // Cleanup code
  };
}, [dependencies]);
```

**Common Use Cases:**
- API calls
- Setting up subscriptions
- Manually changing the DOM
- Cleanup operations

### useContext

Consumes context values.

```javascript
const value = useContext(MyContext);
```

### useReducer

Alternative to useState for complex state logic.

```javascript
const [state, dispatch] = useReducer(reducer, initialState);
```

### useMemo

Memoizes expensive computations.

```javascript
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
```

### useCallback

Memoizes callback functions.

```javascript
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
```

### Custom Hooks

Reusable logic between components.

```javascript
function useCustomHook() {
  // Custom logic
  return value;
}
```

---

## Lifecycle Methods

### Class Components

1. **Mounting**: `componentDidMount()`
2. **Updating**: `componentDidUpdate(prevProps, prevState)`
3. **Unmounting**: `componentWillUnmount()`

### Functional Components (Hooks Equivalent)

```javascript
useEffect(() => {
  // componentDidMount + componentDidUpdate
  return () => {
    // componentWillUnmount
  };
}, []); // Empty array = componentDidMount only
```

---

## Event Handling

React events are SyntheticEvents (wrappers around native events).

```javascript
function Button() {
  const handleClick = (e) => {
    e.preventDefault();
    console.log('Button clicked!');
  };
  
  return <button onClick={handleClick}>Click Me</button>;
}
```

**Event Handling Tips:**
- Use arrow functions or bind methods
- Pass functions, not function calls
- Access event object as first parameter

---

## Conditional Rendering

Render different UI based on conditions.

### if/else

```javascript
if (isLoggedIn) {
  return <Dashboard />;
} else {
  return <Login />;
}
```

### Ternary Operator

```javascript
{isLoggedIn ? <Dashboard /> : <Login />}
```

### Logical &&

```javascript
{isLoggedIn && <Dashboard />}
```

### Switch Statement

```javascript
switch (status) {
  case 'loading':
    return <Loader />;
  case 'error':
    return <Error />;
  default:
    return <Content />;
}
```

---

## Lists and Keys

Render lists of items.

```javascript
const items = ['Apple', 'Banana', 'Orange'];

function FruitList() {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
```

**Key Points:**
- Keys help React identify changed items
- Use unique, stable keys (prefer IDs over indices)
- Keys should be in the array item, not in nested components

---

## Forms and Controlled Components

Controlled components have form data handled by React state.

```javascript
function Form() {
  const [name, setName] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted:', name);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

---

## React Router

Client-side routing for React applications.

```javascript
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
```

---

## Performance Optimization

### React.memo

Prevents unnecessary re-renders.

```javascript
const MyComponent = React.memo(function MyComponent({ name }) {
  return <div>{name}</div>;
});
```

### useMemo

Memoizes expensive calculations.

```javascript
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);
```

### useCallback

Memoizes callback functions.

```javascript
const handleClick = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
```

### Code Splitting

Lazy load components.

```javascript
const LazyComponent = React.lazy(() => import('./LazyComponent'));
```

---

## Common Interview Questions

### 1. What is React?

React is a JavaScript library for building user interfaces, particularly web applications with reusable components.

### 2. What is JSX?

JSX is a syntax extension that allows writing HTML-like code in JavaScript, which gets transpiled to React.createElement calls.

### 3. Difference between Props and State?

- **Props**: Immutable, passed from parent to child
- **State**: Mutable, internal to component, triggers re-renders

### 4. What are React Hooks?

Functions that let functional components use React features like state and lifecycle methods.

### 5. What is the Virtual DOM?

A JavaScript representation of the real DOM. React uses it to efficiently update the UI by comparing previous and current Virtual DOM trees.

### 6. What is Reconciliation?

React's algorithm for efficiently updating the DOM by comparing Virtual DOM trees.

### 7. What are Keys in React?

Special attributes used to identify which items have changed, been added, or removed in lists.

### 8. What is useEffect?

A hook for performing side effects in functional components (API calls, subscriptions, etc.).

### 9. Controlled vs Uncontrolled Components?

- **Controlled**: Form data handled by React state
- **Uncontrolled**: Form data handled by DOM

### 10. What is React.memo?

A higher-order component that prevents unnecessary re-renders of functional components.

### 11. What are the lifecycle methods?

- **Mounting**: componentDidMount
- **Updating**: componentDidUpdate
- **Unmounting**: componentWillUnmount

### 12. What is the difference between useMemo and useCallback?

- **useMemo**: Memoizes values
- **useCallback**: Memoizes functions

### 13. What is Context API?

A way to pass data through the component tree without prop drilling.

### 14. What are Higher-Order Components (HOCs)?

Functions that take a component and return a new component with additional functionality.

### 15. What is Redux?

A state management library (separate from React) for managing global application state.

---

## Best Practices

1. **Component Composition**: Break down components into smaller, reusable pieces
2. **Single Responsibility**: Each component should do one thing well
3. **Props Validation**: Use PropTypes or TypeScript
4. **Avoid Direct State Mutation**: Always use setState or state setters
5. **Keys in Lists**: Use stable, unique keys
6. **Performance**: Use React.memo, useMemo, useCallback when needed
7. **Clean Code**: Keep components small and focused
8. **Error Boundaries**: Catch errors in component trees

---

## Conclusion

React is a powerful library for building modern web applications. Understanding these core concepts will help you succeed in React interviews and build better applications. Practice building projects to solidify your understanding!

