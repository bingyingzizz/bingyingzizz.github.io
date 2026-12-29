# imp.approximate-identity-schwartz · implication · draft translation

**Uniform continuity for complex values.** Write $f=u+iv$, where $u,v$ are real-valued and $|u'|,|v'|\le|f'|\le L$. Apply `thm.mvt` to the real-valued functions: $|u(x)-u(y)|\le L|x-y|$, $|v(x)-v(y)|\le L|x-y|$, so $|f(x)-f(y)|\le|u(x)-u(y)|+|v(x)-v(y)|\le2L|x-y|$. Thus for every $\varepsilon>0$ choose $\eta=\varepsilon/(2L+1)$: $|x-y|<\eta\implies|f(x)-f(y)|<\varepsilon$ for all $x,y$.

> continued in proofs/imp.approximate-identity-schwartz.en.3.md
