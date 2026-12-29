# imp.pasting-closed-cover · implication · draft translation

By `prop.preimage-operations`, taking preimages commutes with taking complements; hence a map is continuous if and only if preimages of closed sets are closed. Suppose $C\subseteq Y$ is closed. Since the $A_k$ cover $X$ and $f|_{A_k}=f_k$, we have
$$f^{-1}(C)=\bigcup_{k=1}^n f_k^{-1}(C).$$
Fix $k$. By continuity of $f_k$, $A_k\setminus f_k^{-1}(C)=f_k^{-1}(Y\setminus C)$ is open in $A_k$. By the subspace topology, it equals $A_k\cap O_k$, where $O_k$ is open in $X$. Therefore
$$f_k^{-1}(C)=A_k\cap(X\setminus O_k)$$
is the intersection of two closed sets in $X$. By `prop.closed-closure-laws`, the intersection is closed, as is the union of finitely many such sets. Hence $f^{-1}(C)$ is closed and $f$ i

> continued in proofs/imp.pasting-closed-cover.en.3.md
