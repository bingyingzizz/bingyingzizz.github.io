# imp.fa-baire-tvs-ubp · implication · draft translation

Assume $I$ is nonempty. For each positive integer $n$, define
$A_n=\bigcap_{i\in I}\{x\in X:\|T_ix\|\le n\}.$
By the reverse triangle inequality the norm is continuous, so the sets in braces are closed, as is their arbitrary intersection. Pointwise boundedness gives $X=\bigcup_{n\ge1}A_n$. Since $X$ is a nonempty Baire space, `lem.countable-closed-cover` implies that some $A_n$ contains an open neighborhood $x_0+V$, where $V$ is an open neighborhood of zero (translations are homeomorphisms).
For $x\in V$, both $x_0+x$ and $x_0$ belong to $A_n$, so $\|T_ix\|\le\|T_i(x_0+x)\|+\|T_ix_0\|\le2n$ holds for every $i$. Given $\varepsilon>0$, set $U=(\varepsilon/(2n+1))V$. Multiplication by a nonzero scal

> continued in proofs/imp.fa-baire-tvs-ubp.en.3.md
