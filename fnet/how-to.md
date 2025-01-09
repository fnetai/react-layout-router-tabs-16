# Developer Guide for @flownet/react-layout-routered-tabs-16

## Overview

The `@flownet/react-layout-routered-tabs-16` library provides a simple way to create tabbed interfaces in React applications, using a router for navigation between tabs. It allows developers to define tabs that align with URL routes, making navigation more intuitive and maintaining a clear structure between user interface elements and application logic.

## Installation

To integrate `@flownet/react-layout-routered-tabs-16` into your project, you can use either npm or yarn. Install the library using one of the following commands:

```bash
npm install @flownet/react-layout-routered-tabs-16
```

or

```bash
yarn add @flownet/react-layout-routered-tabs-16
```

## Usage

To use the library, you will primarily work with two components: `RouterTabs` and `RouterTab`. These components help you create a tabbed interface where each tab corresponds to a different route in your application.

Here is a basic example on how to implement tabbed routing in your React application:

```jsx
import React from 'react';
import { RouterTabs, RouterTab } from '@flownet/react-layout-routered-tabs-16';

function App() {
  return (
    <RouterTabs>
      <RouterTab path="/first">
        <div>First Tab Content</div>
      </RouterTab>
      <RouterTab path="/second">
        <div>Second Tab Content</div>
      </RouterTab>
      <RouterTab path="/third">
        <div>Third Tab Content</div>
      </RouterTab>
    </RouterTabs>
  );
}

export default App;
```

## Examples

### Example 1: Basic Setup

This example demonstrates a simple tabbed interface with three tabs, each linked to different routes.

```jsx
import React from 'react';
import { RouterTabs, RouterTab } from '@flownet/react-layout-routered-tabs-16';

function BasicExample() {
  return (
    <RouterTabs>
      <RouterTab path="/tab1">
        <div>Content for Tab 1</div>
      </RouterTab>
      <RouterTab path="/tab2">
        <div>Content for Tab 2</div>
      </RouterTab>
      <RouterTab path="/tab3">
        <div>Content for Tab 3</div>
      </RouterTab>
    </RouterTabs>
  );
}

export default BasicExample;
```

### Example 2: Initial Route Redirection

When users visit the root path, they can be automatically redirected to the first tab's route using the `RouterTabs` component like in the following example:

```jsx
import React from 'react';
import { RouterTabs, RouterTab } from '@flownet/react-layout-routered-tabs-16';

function RedirectExample() {
  return (
    <RouterTabs>
      <RouterTab path="/dashboard">
        <div>Dashboard Content</div>
      </RouterTab>
      <RouterTab path="/settings">
        <div>Settings Content</div>
      </RouterTab>
      <RouterTab path="/profile">
        <div>Profile Content</div>
      </RouterTab>
    </RouterTabs>
  );
}

export default RedirectExample;
```

## Acknowledgement

The `@flownet/react-layout-routered-tabs-16` library is built by integrating React Router's capabilities with Material-UI's tab components, streamlining the creation of routable tab interfaces in React applications.