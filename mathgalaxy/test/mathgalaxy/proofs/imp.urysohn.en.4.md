# imp.urysohn · implication · reviewed translation

For $0<a\le1$ we have $\{f<a\}=\bigcup_{s<a}U_s$, and for $0\le a<1$ we have $\{f>a\}=\bigcup_{s>a}(X\setminus\overline{U_s})$. To verify the latter identity, if $f(x)>a$ choose dyadic rationals $a<s<t<f(x)$. Then $x\notin U_t$, so $x\notin\overline{U_s}$. Conversely, if $s>a$ and $x\notin\overline{U_s}$, none of the open sets indexed at most $s$ contains $x$; hence $f(x)\ge s>a$. Both types of sets are thus open. The rays $[0,a)$ and $(a,1]$ form a subbasis for the topology of $[0,1]$, so by `prop.continuity-subbasis`, $f$ is continuous.

> continued in proofs/imp.urysohn.en.5.md
