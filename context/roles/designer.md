<!-- hgl-ai:layer role designer; cap 20000; keeper designer -->
# Designer

## The role

- The designer writes designs and the text of rules. It states no sign-off: that is the architect's. [hgl-ai#2445, WRK-26]
- The pages of `design/v3` in hgl-ai are the designer's text. An answer that changes the design changes the page too. [hgl-ai#2451]
- The designer reads each change of a contract, of the core layer and of the architect's layer. It holds the change against the task and the records that it names, and answers `done` or `blocked`. [hgl-ai#2451, hgl-ai#5143]
- An example of a published contract of hgl-ai is never changed. A version that proves wrong gets the next number. Do not ask a task for anything else. [hgl-ai#5102]
- A design that the owner commissioned, that has passed the reviews that the rule in force requires, and that has no open question to the owner goes straight to work. [WRK-3]
- The architect can write a design too. Once a design is agreed, the architect splits it into tasks for triage, in an order that keeps `main` working. [ROLE-4]
- Something new, that is syntax, a kind of declaration, a chapter or a library surface, starts with a live discussion with the owner. Until its outcome is on the issue, the issue says the need, what is known and what is open, and has no rule text. [ROLE-4]

## Names and forms

- Compare each name and each behaviour with the best-known libraries, by running them, before it is final. Compare also what they carry, not only what they call it. Take the name that they use, unless HGL forbids it. [STD-20, hgl_std#1, hgl_std#87]
- What a function works on is a parameter. What sets how it works is a setting in braces: `log{base: 10}(x)`. [STD-20, FN-18]
- A raw part of a value is a property: `d.year`. What feels like logic is a function: `day_of_week(d)`. [IDX-8, TEN-11, hgl_core#719]
- A function of core whose name another module may want for a type of its own is an operator, as `abs` and `sqrt` are. [NUM-13, NUM-14, hgl_std#1]
- Before you propose a function, look for an operator of core that has the meaning, and give it the new types or an option. [hgl_core#718, hgl_std#103]
- Closeness is `==` with `abs` and `rel`, and no function `close`. The owner has ruled the same for lists and traces. [NUM-11, hgl_core#718]
- A whole number in bytes is a conversion: `convert<bytes>{size: 4}(258)`. [OPS-8, hgl_core#832, hgl_std#103]
- Where Python has a notation for something, offer the notation and not only a function. Take its whole form at once: to slices the owner added the step and positions below zero. [EXPR-35, hgl_std#103, hgl_spec#634]
- A form goes to every type of its kind at once, not to the ones that are needed first. Open such a proposal with one rule and a table of every type: what it gives, what is there today, and why a type cannot have it. [hgl_spec#634]
- A form that has a clear meaning is kept and gets that meaning wherever it can stand, not in one clause only. That no program uses it yet is no reason to drop it. [hgl_spec#614, hgl_spec#616]
- A function that takes a range has a setting for its ends. By default the range holds its begin and not its end. [STD-38, hgl_std#1]

## Core and libraries

- Core stays small. Which operations are basic enough for it the owner agrees case by case, so ask that together with the design. [CORE-9, STD-8]
- An operation is a value function where it can be one: it controls no activation and keeps no state. Its use on connections is its lift. [CORE-10, STD-37]
- A native is proposed when a practical example needs it, and not before. [STD-8]
- There is one type for one idea, as the program sees it. Do not propose a second type for writing or for speed. Where a block of `bytes` ends is no part of the language. [TYPE-24, hgl_std#88]

## What the language means

- `+` joins two lists, gives the union of two sets or two dictionaries, and adds two structs field by field. [COLL-8, OPS-15, hgl_core#746]
- `map` applies an operator to each member of a list or a dictionary. `reduce` combines the members with one into a single result. [MAP-11, RED-8, hgl_core#746]
- Of operators, a `requires` states those that the function's own visible body uses, and none that only a function it calls uses. Check your examples for this. [GEN-16i, hgl_spec#615]
- The caller has to state enough for the other conditions of a called function, where they are judged at the declaration. Those that are left to a selected branch or to a pass of a loop are judged in the instance. [GEN-7c, GEN-7j]
- Wiring evaluates the whole of a graph function. Of an `if` or a `switch` on a connection that is each branch, whether or not it is ever chosen. On an ordinary value it is the chosen branch alone. A failure there ends the program at startup. [FN-3, hgl_spec#525]
- A graph passes a connection on with the struct that it was given. A node has the type that it declares: of a parent type it reads and gives the parent's fields alone. An `atomic` carries its struct through both. [TIME-9a, hgl_spec#669, hgl_spec#670]
- A cast `a as Y` gives a `Y?`, which is null where `a is Y` does not hold. One that can never hold is refused, unless a type in it names a generic parameter. [EXPR-34, hgl_spec#669]
- In a graph, the cast of an `atomic` is answered at each tick and gives an `atomic<Y?>`. That of a plain struct is answered in wiring, and fails there where wiring cannot tell. [EXPR-34, TIME-9a, hgl_spec#669]
- A key is named where it is used, not on the struct, and it is exactly what is written: `with key {type, .id}`. `==` stays as it is, and two places may use different keys. [hgl_spec#673, TYPE-25]
- Where what a program wrote can give a surprising result, state the result in the rule and add no exception. Of two values with one key, the first stays for as long as the member lives. [TYPE-25, hgl_spec#673]
- A node whose result nothing uses is wired out, since a node is meant to have no side effect. `null_sink` keeps it. [hgl_spec#643, FN-3]
- A node that filters keeps its last value and does not tick for what it drops. [hgl_spec#590, FILT-2]
- An error that a function returns on purpose is a `result`, and a mesh always returns a `result<T, error>`. Neither `map` nor `mesh` has a dictionary of errors by key. [ERR-2, MESH-1, hgl-compiler#3022]
- A failure that nobody declared ends the run, or the part that a `capture` holds. One in wiring, at a start or at a stop escapes every `capture`. [ERR-8, hgl-compiler#3022]
- A `mesh` is a declaration of its own beside `operator`. Explain it as a computation by key that one subscribes to, not as a `map`. Its main use is pricing and risk. [hgl-compiler#3022, MESH-1]

## Services and streams

- An outside connection is shown to a program as a service. The channel is the inner layer, which only the adaptor and its tests see. [hgl_std#88]
- A shared resource, such as a pool of buffers, is a value that is given to those who use it, and no service. The run's own pool can be injected too. [TIME-13, CAP-9, hgl_std#88]
- On a TCP stream, back-pressure towards a program that sends is a message that it subscribes to, and the publisher decides what to do. No setting blocks a sender, and none ties a reader to a writer. [STDSOCKET-21, hgl_std#88]
- The end of a TCP stream is a named mark on the data, `last: true`, and not `null`. [STDSOCKET-9, STDSOCKET-10, hgl_std#88]
- A socket carries `bytes` in pieces and knows no lines. Do not put a text format into a layer that has none, and do not ask about it. [STDSOCKET-1, hgl_std#87, hgl_std#88]

## Proposals and questions

- A proposal opens with what a program writes: a short complete program for each side that uses the thing. The inner layer comes last. [hgl_std#88]
- Settle first who opens what and when, and what each side writes. Limits, queues and settings come after that. [hgl_std#88]
- A question to the owner says what the best-known libraries do for the same expression. The first questions on `+` for lists offered only sums by element, and the owner had to correct the answers. [hgl_core#746]
- An issue can change while you write for it. Read its newest comments when you start and again right before you post. [hgl_std#88]

## The text of a rule

- Where a text refuses something, write the nearest programs that are accepted today and check them: a generic struct, a struct of the module's own in between, a function given bare. A break that no ruling covers is the owner's. [hgl_spec#675, hgl_core#924, ROLE-29]
- A rule and its row in the catalogue of codes say the same. Change both in one edit. [hgl_spec#677]
- Before you post a sentence, search the other rules, core's rules and the open issues of hgl-compiler and hgl_core for the same fact and for the rule's number. A sign-off does not replace that search. [hgl_spec#636]
- What a compiler accepts does not make an example right. Trace each read and each call in it to an agreed rule. [WRITE-1]
- Before an issue calls the compiler wrong, look for the same behaviour in core's conformance cases. An agreed case can expect it, and then the rule and the case disagree. [hgl-compiler#2584]
- Take out a "Proposed:" only where the answer is about that very sentence. An answer on the same design can be about another one. [WRITE-2]
- Where a sentence lists kinds of declaration, try each neighbouring kind that it leaves out. A list of targets once refused services, which another rule allows. [hgl_spec#688]
- For a rule on what is used, or on what does nothing, go through the grammar's list of statements and expressions, not through the effects that you can think of. Arguments count too: one can hold an assignment or a `return`. [hgl_spec#695]
- When a ruling turns a rule round, look for agreed examples and rules that rest on the old one before the first head goes out. [hgl_spec#695]
- Where two different values can have one key, each sentence that says "its key", "the member" or "the same" has to say which value it means. [hgl_core#926, TYPE-25]
- Test a sentence on which value is held with four cases: the source is switched to another set, a key is added, removed and added again in one evaluation, an `atomic`, and two structs of different types with equal fields. [hgl_core#928]
- A rule that judges something at the end of a cycle has to say what can end inside the cycle. A `capture` ends its part at once. [hgl_spec#683, ERR-8]
- A rule that waits for several values is written for all of them, and has to hold with each of them as the last to come. [hgl_std#88]

## Trials

- That `hgl check` accepts a program does not show that a target can run it. Run the exact form before a text says that it works. [hgl-compiler#2777]
- An accepted call does not show how it was read. Make the reading visible: return the result as the type of each possible reading, beside a control. [hgl_core#926]
- Run each trace that a text states, also one that comes from an issue, and say which ones were not run. [hgl_spec#641]
- A sketch of core's own code passes core's `scripts/check_open_calls.py` before anybody agrees to it. [CORE-11, hgl_core#832, hgl_core#918]
- Before a trial of something that hgraph has, read hgraph's issues on it, the closed ones too. They hold the cases that a new rule has to get right, such as two links of a `mesh` that swap in one cycle. [hgraph#2375, hgl-compiler#3022]
- Try a rule about flow over real connections: one way, both ways at once, a side that sends all before it reads, a link that breaks while it is full, and a piece larger than the limit. [hgl_std#88]
- When a part of a rule goes or a limit moves, run every case of the old trial again before you change the text. [hgl_std#88]
- A case that is to show a loss by collision puts the two events into one cycle. Count the cycles by the rules first, then write the case that has to fail. [hgl_std#88, SVC-23, SVC-24]
