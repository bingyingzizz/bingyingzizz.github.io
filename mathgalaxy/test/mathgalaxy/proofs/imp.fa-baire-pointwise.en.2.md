# imp.fa-baire-pointwise · implication · draft translation

The triangle inequality gives
$$|d(a,b)-d(a',b')|\le d(a,a')+d(b,b').$$
so if $f_i,f_j$ are continuous, then $x\mapsto d(f_i(x),f_j(x))$ is continuous. Thus $F_{n,k}$ is an intersection of closed sets, hence closed. For every $x$, pointwise convergence gives $f_n(x)\to f(x)$, and a convergent sequence is Cauchy. Therefore for fixed $k$ these closed sets cover $X$. By the countable closed cover lemma, $O_k=\bigcup_n\operatorname{int}F_{n,k}$ is open and dense. Since $X$ is a Baire space, $O=\bigcap_k O_k$ is dense.

> continued in proofs/imp.fa-baire-pointwise.en.3.md
