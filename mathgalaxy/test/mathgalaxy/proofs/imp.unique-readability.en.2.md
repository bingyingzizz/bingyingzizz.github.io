# imp.unique-readability · implication · draft translation

**Term prefixes.** First show that if a term $t$ is a prefix of a term $t'$ (allowing equality), then $t=t'$. Induct on the length of $t'$. The first symbols agree. If the first symbol is a variable or constant, both have just that symbol and agree. If it is a nullary function symbol $f$, both are $f()$, hence equal. If the first symbol is an $n$-ary function symbol $f$ with $n\ge1$, choose arbitrary construction decompositions and write
$$t=f(t_1,\ldots,t_n),\qquad t'=f(t'_1,\ldots,t'_n).$$
$t_1$ and $t'_1$ begin at the same position, so one is a prefix of the other. Both are shorter than $t'$; induction gives $t_1=t'_1$. The following commas therefore have the same position, and $t_2$ and $t'_2$ again start at 

> continued in proofs/imp.unique-readability.en.3.md
