# imp.derived-formula-induction · implication · draft translation

Assume $n\in S$ and take a construction sequence of length $n+1$. Its first $n$ entries still form a construction sequence, so all have $P$. If the last entry is initial, it has $P$ by hypothesis. If it is $f()$, the assumption in the proposition for $n=0$ gives $P$. The zero here is the arity of the function symbol, not the length of the construction sequence. This step requires no preceding objects. Otherwise it is obtained from one or more preceding objects by a generation rule; they all have $P$, so the last entry has $P$. Thus $n+1\in S$.

By induction on natural numbers $S=\mathbb N$, so every term or formula has $P$. ∎

> continued in proofs/imp.derived-formula-induction.en.4.md
