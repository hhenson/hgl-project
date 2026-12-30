# Episode 6: Making choices

The scene and cue marks follow episode 2. Displayed code comes from `hgl/desk.hgl`. The drawings illustrate the expected test traces.

## open: One price, two decisions

Seen: the episode 2 desk at price 57. Follow the average to the alert, then show the alarm function.

(pause 0.3)
> [desk] The desk already makes a choice. [alarm] Its if picks a word, alarm [quiet] or quiet, from two numbers.
(pause 0.5)
> Now the choice is a bigger one: which part of the desk runs at all.
(pause 0.5)
(pause 0.7)
> The desk gets a panel. The trader can open it or close it, and can view a share or a bond.
(pause 0.5)
(pause 1.0)

## gate: Open the quote panel

Seen: the condition above the quote wire. Five test columns arrive at the cue marks.

> [code] Start with a panel that shows the current price. Open is a condition that changes over time, with a wire of its own.
(pause 0.5)
> The if here belongs to the graph. When open is true, the branch connects the price to the panel. With open false and no else, the panel has no value.
(pause 0.6)
> [closed] The first price is fifty. The panel is closed. The price wire still holds fifty.
(pause 0.4)
> [opened] The trader opens the panel. The price is quiet in that cycle. The branch can already read fifty, so the panel shows it.
(pause 0.5)
> [update] Fifty-two comes in while the panel is open. That price goes through to the panel.
(pause 0.4)
> [close] Now the trader closes it as fifty-one arrives. The price is still available upstream. The panel goes blank.
(pause 0.4)
> [reopen] Open it again and fifty-one is there, a price that arrived while the panel was closed.
(pause 0.9)

## route: Share or bond

Seen: the enum and switch. Show each path, then open the share branch to show the high tracker.

> [kind] Now give the desk a choice with names. The instrument can be share or bond. These are the two members of the instrument type.
(pause 0.5)
> [switch] The switch reads kind. Each case names a member. Kind is a separate input from price. A price of fifty can go through either case, according to the instrument the trader chooses. The share case sends the price through a node that tracks the highest price. The bond case sends the current price straight through.
(pause 0.6)
> [active] The drawing shows the two places a path can go. A solid path is in use. When the trader picks the bond, the share branch stops. The bond branch takes its place.
(pause 0.6)
> [high] Open the high tracker. Inside it, an if compares the price with the saved high. A higher price changes that number and sends it on. The node keeps the number between arrivals.
(pause 0.5)
> The if inside the node compares two numbers. The switch outside decides how long this tracker lives.
(pause 0.9)

## restart: Return to the share

Seen: follow the seven cycles. Show the held readings in the graph and the publications below it.

> [one] Pick the share at fifty. The tracker begins at zero. Fifty becomes its first high.
(pause 0.5)
> [two] The next price is fifty-two. Kind is quiet, so the same tracker takes the new price. The panel shows fifty-two.
(pause 0.5)
> [three] Now the kind input sends share again, and the price drops to fifty-one. The repeated choice keeps the tracker. Fifty-one is below its high. The panel holds fifty-two, and the test expects silence in that column.
(pause 0.6)
> [four] Change kind to bond. The share tracker goes away with its saved high. The bond panel shows fifty-one, the price already on the wire.
(pause 0.5)
> [five] Then forty-nine arrives on the price wire. The bond panel follows it.
(pause 0.4)
> [six] Choose share again. A fresh tracker starts. It gets the price the wire holds right now, forty-nine. That is the first high of this visit.
(pause 0.5)
> [seven] Then fifty-three comes in. The new tracker raises its high. The last column records the new publication.
(pause 0.9)

## keep: Keep the tracker outside

Seen: move the tracker upstream. Compare the two publication traces. Then show the separate assertion with a new high during the bond view.

> [move] Suppose the desk wants the high from the whole incoming price feed. Place the tracker before the switch. The share case now reads high, the output of that tracker.
(pause 0.6)
> [outside] Follow the price wire. It feeds the tracker even while the panel shows the bond price. The tracker belongs to the enclosing graph, so changing cases leaves that box in place.
(pause 0.6)
> [same] The same prices again. At the return to the share, the panel reads fifty-two.
(pause 0.5)
> [compare] Compare the return column. With the tracker inside, the high is forty-nine. With it outside, the high is fifty-two. The input lists are the same.
(pause 0.6)
> [during] And a price of fifty-seven during the bond view counts too. Back at the share, the panel shows it at once.
(pause 0.9)

## next: A choice about lifetime

Seen: the upstream tracker and the selected share path. Close on the next episode title.

> [review] Put work inside a case when it belongs to that visit, and before the switch when it has to outlive it.
(pause 0.6)
> [next] Next, a price arrives that the desk cannot use.
(pause 2.4)
