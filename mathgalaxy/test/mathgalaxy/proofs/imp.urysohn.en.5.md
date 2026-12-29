# imp.urysohn · implication · draft translation

For $0<a\le1$ we have $\{f<a\}=\bigcup_{s<a}U_s$, and for $0\le a<1$ we have $\{f>a\}=\bigcup_{s>a}(X\setminus\overline{U_s})$. In the latter formula, if $f(x)>a$, choose two dyadic rationals satisfying $a<s<t<f(x)$. Then $x\notin U_t$, hence $x\notin\overline{U_s}$. Conversely, if $s>a$ and $x\notin\overline{U_s}$, none of the open sets with index at most $s$ contains $x$, hence $f(x)\ge s>a$. Both kinds of sets are therefore open. The rays $[0,a)$ and $(a,1]$ form a subbasis for the topology of $[0,1]$. By `prop.continuity-subbasis`, $f$ is continuous.

> continued in proofs/imp.urysohn.en.6.md
