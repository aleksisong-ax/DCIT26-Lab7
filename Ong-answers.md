# Laboratory 7 — Written Answers

## Q1. What is the difference between Button and Pressable? When would you choose Pressable?

**Button** is a built-in, platform-styled button. It is quick to use — you give it a `title` and an `onPress` handler — but it is barely customizable. The only visual prop it accepts is `color` (which tints the text on iOS and the background on Android). It cannot contain custom children such as icons or images, and its style cannot change based on whether it is being pressed.

**Pressable** is a generic wrapper that makes *any* component pressable. It is fully customizable: you can put any content inside it (text, icons, images), and its `style` prop can be a **function** that receives `{ pressed }`, so the appearance can change while the user is holding it down. It also supports extra handlers such as `onPressIn`, `onPressOut`, and `onLongPress`.

**Choose Pressable** when you need custom styling, pressed-state feedback (like the "Reset counter" button in this lab, whose background changes while held), icons, or a non-text layout. **Choose Button** when you just need a simple, standard, platform-consistent button quickly (like the `-` and `+` counter buttons).

## Q2. When would you use FlatList instead of ScrollView?

Use **FlatList** for long lists of data — dozens or hundreds of items. FlatList **virtualizes** rendering: it only renders the items currently visible on screen (plus a small buffer above and below), so memory usage and performance stay good even with very long lists. ScrollView renders **all** of its children at once, which is fine for a small, fixed amount of content (such as a form) but becomes slow and memory-hungry for long lists.

FlatList also comes with built-in conveniences for lists: `renderItem`, `keyExtractor`, `refreshControl` (pull-to-refresh), and `onEndReached` (infinite scroll). In this lab, FlatList renders the five favorite foods, and all the other components are placed in its `ListHeaderComponent` so the whole screen scrolls as one list (putting a FlatList inside a ScrollView triggers a warning).

## Q3. Why does TextInput use onChangeText instead of onChange with event.target.value?

React Native has no DOM, so there is no browser-style event object with `event.target.value`. Instead, `onChangeText` passes the **new string value directly** to the handler. That means you can write `onChangeText={setName}` and the state setter receives the text straight away — no need to unwrap an event or create a synthetic event object. It is simpler, and it matches how React Native's controlled components work: the handler always receives exactly the value you need to store in state.
