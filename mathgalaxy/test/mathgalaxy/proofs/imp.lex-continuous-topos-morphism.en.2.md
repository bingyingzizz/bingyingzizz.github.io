# imp.lex-continuous-topos-morphism · implication · draft translation

This indexing category is filtered. The terminal object gives $X'\to g(1)=1$, so it is nonempty. For $v_1:X'\to g(X_1)$ and $v_2:X'\to g(X_2)$, since $g(X_1\times X_2)=g(X_1)\times g(X_2)$, the arrow $(v_1,v_2)$ gives a common successor. Suppose $k,l:X_2\rightrightarrows X_1$ satisfy $g(k)v_2=g(l)v_2$. Then $v_2$ factors through $g(\operatorname{Eq}(k,l))=\operatorname{Eq}(g(k),g(l))$, giving a successor equalizing the two parallel arrows. By `prop.filtered-exact`, left Kan extension preserves finite limits pointwise, so $f^{-1}$ is left exact. By `def.morphism-of-sites` and `def.topos-morphism` this gives the required morphism of sites and geometric morphism.

> continued in proofs/imp.lex-continuous-topos-morphism.en.3.md
