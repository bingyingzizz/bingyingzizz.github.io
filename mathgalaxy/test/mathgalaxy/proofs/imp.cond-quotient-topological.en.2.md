# imp.cond-quotient-topological · implication · draft translation

In the notation of `def.topo-ab-group`, write $q:M\to M/N$. For an open set $U$, $q^{-1}q(U)=\bigcup_{n\in N}(U+n)$ is open; by `def.quotient-topology`, $q$ is an open surjection. $q\times q$ is also open and surjective, so addition and negation descend continuously from $M$. If $q(x)\ne q(y)$, then $x-y\notin N$. Since $N$ is closed and subtraction continuous, choose open neighborhoods $U,V$ of $x,y$ with $(U-V)\cap N=\emptyset$, giving disjoint open neighborhoods $q(U),q(V)$. Thus the quotient is Hausdorff, in particular weak Hausdorff. The image of a compact neighborhood is compact by continuity and is a neighborhood of the image point by openness, hence the quotient remains locally compact.
By 

> continued in proofs/imp.cond-quotient-topological.en.3.md
