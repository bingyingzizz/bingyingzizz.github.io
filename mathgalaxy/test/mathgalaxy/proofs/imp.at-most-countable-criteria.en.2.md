# imp.at-most-countable-criteria · implication · reviewed translation

Suppose $E$ is infinite. For every $k\in E$, the set $E$ must contain a number larger than $k$. Otherwise $E\subseteq k+1$ and `prop.finite-set-laws` would imply that $E$ is finite. Write $s(k)$ for the least number of $E$ exceeding $k$, and $e_0$ for the least number of $E$. Recursively define $e_{n+1}=s(e_n)$ by `thm.induction`. The sequence $(e_n)$ is strictly increasing, so $n\mapsto e_n$ is injective. Assume some $k\in E$ is absent from the sequence. Then $e_0<k$. If $e_n<k$, minimality of $s(e_n)$ gives $e_{n+1}\le k$; since also $e_{n+1}\ne k$, we obtain $e_{n+1}<k$. Thus $\mathbb N$ injects into the finite set $k$, contradicting infinitude of $\mathbb N$. Therefore 

> continued in proofs/imp.at-most-countable-criteria.en.3.md
