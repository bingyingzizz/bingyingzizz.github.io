# imp.membership-descent · implication · draft translation

ax.found + ax.repl ⇒ prop.membership-descent

Take a minimal element of the set consisting of the terms

**Exclude descending chains by foundation.** Suppose such a sequence exists, namely a function $n\mapsto x_n$ with domain the natural numbers. By `ax.repl`, its range $A=\{x_n:n\in\mathbb N\}$ is a nonempty set. The axiom of `ax.found` gives some $x_n\in A$ such that $x_n\cap A=\emptyset$. But $x_{n+1}\in x_n$ and $x_{n+1}\in A$, a contradiction.

> continued in proofs/imp.membership-descent.en.2.md
