# imp.dependent-choice-implies-countable-choice · implication · reviewed translation

Let $(A_n)_{n\in\mathbb N}$ be a sequence of nonempty sets. For a natural number $n$, a function with domain $n=\{0,\ldots,n-1\}$ such that every $k<n$ satisfies $s(k)\in A_k$, denoted $s$, is called an initial segment of length $n$. Every initial segment is a subset of $\mathbb N\times\bigcup_{k\in\mathbb N}A_k$. Obtain this product by `ax.union` and `thm.product`, then use `ax.power` and `ax.sep` to separate out the set of all initial segments, denoted $E$. The empty function is an initial segment of length $0$, so $E\ne\emptyset$.

> continued in proofs/imp.dependent-choice-implies-countable-choice.en.3.md
