# imp.no-descent-foundation · implication · draft translation

def.dependent-choice + thm.product + ax.sep ⇒ prop.no-descent-foundation

Choose terms successively from a set without a minimal element

Prove the contrapositive. Suppose there is a nonempty set $A$ such that every $x\in A$ satisfies $x\cap A\ne\emptyset$, that is, there exists $y\in A$ satisfying $y\in x$. By the existence of the Cartesian product (`thm.product`) and the axiom of Separation (`ax.sep`),
$$R=\{(x,y)\in A\times A:y\in x\}$$
is a binary relation on $A$, and every element of $A$ has a successor. Choose $x_0\in A$. By `def.dependent-choice` we obtain a sequence $(x_n)$ such that every $n$ satisfies $x_nRx_{n+1}$, that is, $x_{n+1}\in x_n$. This is an infinite descending membership chain.

> continued in proofs/imp.no-descent-foundation.en.2.md
