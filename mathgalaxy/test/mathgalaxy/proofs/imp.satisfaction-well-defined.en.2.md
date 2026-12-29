# imp.satisfaction-well-defined · implication · draft translation

**Term values.** Take $X$ to be the set of all maps from $E$ to $A$. A variable $v$ corresponds to the map $s\mapsto s(v)$, and a constant to the constant map with value its interpretation. For a $n$-ary function symbol $f$ put
$$G_f(h_1,\ldots,h_n)(s)=f^{\mathfrak A}(h_1(s),\ldots,h_n(s)).$$
By the recursive definition for terms in unique readability, there is a unique map sending each term $t$ to an element of $X$ and satisfying these equations. Its value at $s$ is $t^{\mathfrak A}[s]$; the equations are precisely the recursive clauses for term evaluation.

> continued in proofs/imp.satisfaction-well-defined.en.3.md
