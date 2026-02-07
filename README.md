Implementation of TypeScript Features and OOP 
In this project, I implemented core TypeScript features to improve code reliability, scalability, and maintainability.
I used strong typing through interfaces and type aliases to clearly define data structures, which reduced ambiguity 
and helped catch errors at compile time instead of runtime. Classes were used to model core entities,
applying object-oriented programming principles such as encapsulation and abstraction. 
By keeping properties private or protected and exposing behavior through public methods, 
I ensured better control over how data was accessed and modified. Inheritance and composition were
selectively applied to promote code reuse while avoiding overly complex class hierarchies, making the 
overall design easier to extend and maintain.

Challenges Encountered and How They Were Overcome
One of the main challenges was adapting to TypeScript’s strict type system, 
especially when migrating logic that was originally written in JavaScript. 
Type errors initially slowed development, particularly when dealing with optional
properties and union types. I overcame this by carefully analyzing compiler errors, 
refining interface definitions, and leveraging utility types such as Partial and Readonly where appropriate.
Another challenge was structuring classes in a way that followed OOP best practices without overengineering.
This was addressed by focusing on single responsibility for each class and regularly refactoring code to keep it clean and purposeful.

Asynchronous Operations and Error Management
Asynchronous operations were handled using async and await to keep the code readable and maintain 
a synchronous-like flow. API calls and other asynchronous tasks were wrapped in try...catch 
blocks to manage errors gracefully. I also used typed responses and custom error objects to 
ensure consistent error handling across the application. This approach made debugging easier
and improved the user experience by allowing meaningful error messages and fallback logic instead of unhandled failures.
