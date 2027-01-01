# imp.nat-well-order · implication · draft translation

Consider the membership relation on $S(n)$. Every element of $n$ precedes $n$ in the membership order, whereas $n\notin n$: otherwise $n$ would be one of its own elements, violating irreflexivity of membership on $n$. Thus the order on $S(n)$ extends the well-order of $n$ by appending $n$ as a last element. Let $A\subseteq S(n)$ be nonempty. If $A\cap n\ne\emptyset$, its least element in $n$ is also the least element of $A$; otherwise $A=\{n\}$. Thus $S(n)$ is again an ordinal.

**$\omega$ is an ordinal.** By the preceding step, the elements of $\omega$ are ordinals and are also subsets of $\omega$. By `thm.ordinal-trichotomy`, membership strictly well-orders the set of ordinals $\omega$, so $\omega$ is an ordinal.

> continued in proofs/imp.nat-well-order.en.3.md
