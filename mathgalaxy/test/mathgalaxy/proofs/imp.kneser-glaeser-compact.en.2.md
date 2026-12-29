# imp.kneser-glaeser-compact · implication · draft translation

For $a\in A$, write $G_a$ for the Taylor polynomial of $g$ at $a$ of degree $k-s$, and $F_a$ for the Taylor polynomial of $f$ at $g(a)$ of degree $k$. Truncate $F_a(G_a(x))$ in $x-a$ through degree $k$, and denote it by $P_a(x)$. Its constant term is $f(g(a))$, and its terms of degree one through $s$ vanish. Uniformly for $|x-a|\le r$,
$$P_a(x)=f(g(x))+o(r^k)\qquad(r\downarrow0).$$
Indeed, by `prop.taylor-peano-multi`, near a compact set the Taylor remainder of a $C^l$ function of order $l$ is uniformly $o(r^l)$. Choose a sufficiently small closed neighborhood of the compact set within the domain; it is compact by `cor.heine-borel`, so all derivatives of the relevant orders admit uniform bounds there. Hence 

> continued in proofs/imp.kneser-glaeser-compact.en.3.md
