# imp.weak-hausdorff-basic · implication · draft translation

Given a compact Hausdorff space $S$ and a continuous map $f:S\to X$, put $K=f(S)$. By `prop.compact-basic-operations`, $K$ is compact. Closed subsets of $S$ are compact Hausdorff, so their images are closed in $X$ and hence in $K$. Take two distinct points of $K$. Their fibers are disjoint closed subsets of $S$. By normality of $S$, choose disjoint open sets $U,V$ containing the respective fibers. Then $K\setminus f(S\setminus U)$ and $K\setminus f(S\setminus V)$ are the required open neighborhoods. A common point would have a nonempty fiber contained in both $U,V$, a contradiction. Thus $K$ is Hausdorff.

> continued in proofs/imp.weak-hausdorff-basic.en.3.md
