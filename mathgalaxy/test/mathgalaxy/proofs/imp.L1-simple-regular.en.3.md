# imp.L1-simple-regular · implication · draft translation

If $K$ is nonempty, for any nonempty set $A$ write $d(x,A)=\inf_{y\in A}|x-y|$. The triangle inequality for Euclidean distance gives $d(x,A)\le |x-z|+d(z,A)$, and interchanging $x,z$ gives $|d(x,A)-d(z,A)|\le|x-z|$, so distance to a set is continuous. If $U^c$ is nonempty, since $U$ is open and $K\subseteq U$, each $x\in K$ satisfies $d(x,U^c)>0$. By `prop.compact-basic-operations`, its continuous image on $K$ is a nonempty compact subset of the real line; by `cor.heine-borel` this image is closed and bounded, so its infimum is attained, giving a positive minimum. Take $r>0$ smaller than this minimum; if $U^c$ is empty choose any $r>0$.

> continued in proofs/imp.L1-simple-regular.en.4.md
