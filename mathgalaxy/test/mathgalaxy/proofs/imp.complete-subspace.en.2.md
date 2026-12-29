# imp.complete-subspace · implication · draft translation

**Complete subspaces are closed.** Suppose $A$ is complete, with $x\in\overline A$. By `prop.metric-ball-basis`, $X$ is first countable, and by `prop.first-countable-closure` there exists a sequence in $A$ converging to $x$. By `prop.cauchy-subsequence-limit` it is Cauchy, hence has a limit $a$ in $A$. The restricted metric does not change distances between two points, so the sequence also converges to $a$ in $X$. Uniqueness of limits gives $x=a\in A$. Hence $\overline A=A$.

> continued in proofs/imp.complete-subspace.en.3.md
