# imp.fundamental-class-ring · implication · reviewed translation

**Subtract finitely many members.** For $C,B_1,\ldots,B_n\in\mathfrak{E}$, first prove $C\setminus(B_1\cup\cdots\cup B_n)\in\mathfrak{A}$. Induct on $n$. For $n=0$ the expression is simply $C$. Suppose $C\setminus(B_1\cup\cdots\cup B_n)=\bigsqcup_kD_k$ is a finite disjoint union and $D_k\in\mathfrak{E}$. Then
$$C\setminus(B_1\cup\cdots\cup B_{n+1})=\bigsqcup_k\,(D_k\setminus B_{n+1}).$$
By the definition of a fundamental class, each $D_k\setminus B_{n+1}$ is a union of finitely many pairwise disjoint sets in $\mathfrak{E}$. Pieces for different $k$ lie in different $D_k$ and are disjoint from one another, so the right-hand side belongs to $\mathfrak A$.

> continued in proofs/imp.fundamental-class-ring.en.3.md
