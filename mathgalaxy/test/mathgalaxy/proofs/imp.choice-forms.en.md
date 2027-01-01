# imp.choice-forms · implication · reviewed translation

ax.choice + def.choicefn + thm.arbitrary-product + thm.product + prop.ordered-pair-equality + ax.repl ⇒ prop.choice-forms

Use the indices to give the sets mutually distinct tags

**(1) implies (2).** Replacement `ax.repl` ensures that the range $\{A_i:i\in I\}$ is a set. By `ax.choice` choose a choice function $c$ on it; by `thm.arbitrary-product`, $i\mapsto c(A_i)$ is an element of the required product. Repeated occurrences of the same set may use the same chosen value.

**(2) implies (3).** Take $F$ itself for the index set and put $A_X=X$. An element $f$ of the product satisfies $f(X)\in X$. Let $C$ denote its range. If $f(Y)\in X$, then $Y\cap X\ne\emptyset$, hence $X=Y$ and so $C\cap X=\{f(X)\}$.

> continued in proofs/imp.choice-forms.en.2.md
