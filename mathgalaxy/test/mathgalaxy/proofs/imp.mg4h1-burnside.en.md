# imp.mg4h1-burnside · implication · draft translation

prop.action-partition + thm.orbit-stabilizer ⇒ thm.burnside

Counting fixed-point pairs by each of the two components

Collect all pairs satisfying $gx=x$, denoted $(g,x)$, into the set $A$. Fixing $g$, the second component can be chosen arbitrarily from $X^g$. Fixing $x$, the first component can be chosen arbitrarily from its stabilizer $G_x$. Hence
$$\sum_{g\in G}|X^g|=|A|=\sum_{x\in X}|G_x|.$$
Partition the sum on the right by orbits. For an orbit $O$ and arbitrary $x$ in it, the orbit–stabilizer theorem gives $|G_x|=|G|/|O|$, so that orbit contributes $|O|\cdot |G|/|O|=|G|$. The total is $|X/G|\,|G|$; dividing by $|G|$ gives the result.

> continued in proofs/imp.mg4h1-burnside.en.2.md
