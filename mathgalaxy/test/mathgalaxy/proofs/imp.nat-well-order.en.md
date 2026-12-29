# imp.nat-well-order · implication · draft translation

thm.omega + thm.induction + def.ordinal + thm.ordinal-trichotomy + prop.ordinal-successor-limit ⇒ prop.nat-well-order

Showing by induction that every natural number is an ordinal, then comparing limit ordinals with inductive sets

**Every natural number is an ordinal.** By induction on $n$ we prove that $n$ is an ordinal and $n\subseteq\omega$. The empty set satisfies both assertions. Suppose they hold for $n$. Then $S(n)=n\cup\{n\}\subseteq\omega$. An element of $S(n)$ either belongs to $n$ or is $n$ itself; in either case it is a subset of $S(n)$. Thus $S(n)$ is transitive.

> continued in proofs/imp.nat-well-order.en.2.md
