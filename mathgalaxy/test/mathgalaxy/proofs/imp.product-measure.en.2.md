# imp.product-measure · implication · draft translation

*Proof.* Fix $x \in X$. If $x \in A$, for the indices $j$ for which $x \in A_j$, the corresponding sets $B_j$ are pairwise disjoint because the rectangles are disjoint, and their union is $B$ ($y \in B \iff (x,y) \in A \times B$). Countable additivity of $\nu$ gives $\nu(B) = \sum_{j : x \in A_j} \nu(B_j)$. If $x \notin A$, the $j$ for which $x \in A_j$ must satisfy $B_j = \emptyset$ (otherwise $(x, y) \in A_j \times B_j \subseteq A \times B$), contributing zero. Thus for every $x$, in $[0,\infty]$,

$$\chi_A(x)\,\nu(B)=\sum_j\chi_{A_j}(x)\,\nu(B_j).$$

> continued in proofs/imp.product-measure.en.3.md
