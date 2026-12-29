# imp.at-most-countable-criteria · implication · draft translation

Suppose $E$ is infinite. For every $k\in E$, $E$ has a number exceeding $k$; otherwise $E\subseteq k+1$ and by `prop.finite-set-laws`, $E$ is finite. Denote by $s(k)$ the least number in $E$ greater than $k$, and by $e_0$ the least number in $E$; use `thm.induction` to define $e_{n+1}=s(e_n)$ recursively. The sequence $(e_n)$ is strictly increasing, so $n\mapsto e_n$ is injective. If some $k\in E$ never appears, then $e_0<k$. If $e_n<k$, minimality of $s(e_n)$ gives $e_{n+1}\le k$; also $e_{n+1}\ne k$, hence $e_{n+1}<k$. Thus $\mathbb N$ injects into the finite set $k$, contradicting infinitude of $\mathbb N$. Therefore $n\mapsto e_n$ is a bijection $\mathbb N\to E$ and $A$ is countabl

> continued in proofs/imp.at-most-countable-criteria.en.3.md
