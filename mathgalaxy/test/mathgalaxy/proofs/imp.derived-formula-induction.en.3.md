# imp.derived-formula-induction · implication · draft translation

Suppose $n\in S$ and take a construction sequence of length $n+1$. Its first $n$ entries themselves form a construction sequence, so all satisfy $P$. If the final entry is initial, then by hypothesis it satisfies $P$. If the final entry is $f()$, the hypothesis for $n=0$ in the proposition gives $P$. Here zero denotes the arity of the function symbol, not the length of the construction sequence. No previous object is needed for this step. In all other cases the last entry is formed from one or more earlier entries by a formation rule; those entries satisfy $P$, hence the final entry also satisfies $P$. Thus $n+1\in S$.

> continued in proofs/imp.derived-formula-induction.en.4.md
