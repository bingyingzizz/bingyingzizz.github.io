# imp.closed-sieve-closure · implication · draft translation

If $f^*\overline S$ covers $V$, then every arrow $g$ in it satisfies $fg\in\overline S$, so $g^*(f^*S)=(fg)^*S$ covers. By transitivity of covering, $f^*S$ covers, i.e. $f\in\overline S$. Thus $\overline S$ is a closed sieve. If $Z$ is a closed sieve containing $S$, then for $f\in\overline S$ we have $f^*S\subseteq f^*Z$, and the latter covers as well (a sieve containing a covering sieve covers). Closedness gives $f\in Z$. Hence the closure is the least closed sieve.

In particular, $S$ is closed if and only if $\overline S=S$. For every $h:V\to U$ and $g:W\to V$,

$$g\in h^*\overline S\iff hg\in\overline S\iff (hg)^*S\in J(W)\iff g^*(h^*S)\in J(W)\iff g\in\overline{h^*S}.$$

> continued in proofs/imp.closed-sieve-closure.en.3.md
