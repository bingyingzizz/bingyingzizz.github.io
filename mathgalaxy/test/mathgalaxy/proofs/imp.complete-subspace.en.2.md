# imp.complete-subspace · implication · reviewed translation

**Complete subspaces are closed.** Suppose $A$ is complete and $x\in\overline A$. By `prop.metric-ball-basis`, $X$ is first countable, and then by `prop.first-countable-closure` there is a sequence in $A$ converging to $x$. By `prop.cauchy-subsequence-limit`, it is a Cauchy sequence, so it has, in $A$, a limit $a$. Restricting the metric does not change the distance between two points, so in $X$ the sequence also converges to $a$. By uniqueness of limits, $x=a\in A$. Hence $\overline A=A$.

> continued in proofs/imp.complete-subspace.en.3.md
