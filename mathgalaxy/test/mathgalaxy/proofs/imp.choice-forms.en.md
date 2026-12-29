# imp.choice-forms · implication · draft translation

ax.choice + def.choicefn + thm.arbitrary-product + thm.product + prop.ordered-pair-equality + ax.repl ⇒ prop.choice-forms

Use indices to attach distinct tags to the sets

**1 implies 2.** By `ax.repl`, the range $\{A_i:i\in I\}$ is a set. By `ax.choice`, take a choice function on it, denoted $c$. Then $i\mapsto c(A_i)$ belongs to the desired product by `thm.arbitrary-product`. Repeated sets may be assigned the same value.

**2 implies 3.** Use $F$ itself as the index set and put $A_X=X$. An element $f$ of the product satisfies $f(X)\in X$. Let $C$ be its range. If $f(Y)\in X$, then $Y\cap X\ne\emptyset$, hence $X=Y$, and therefore $C\cap X=\{f(X)\}$.

> continued in proofs/imp.choice-forms.en.2.md
