# imp.henkin-completeness · implication · draft translation

**Term model.** Define $s\sim t$ for closed terms if and only if $(s=t)\in T$. Reflexivity follows from the equality axioms. From $s=t$ and $s=s$ apply equality substitution to $x=s$ to obtain $t=s$. From $s=t$ and $t=u$ substitute in $s=x$ to obtain $s=u$. Thus $\sim$ is an equivalence relation.

Suppose closed terms $s,t$ are equivalent. First write $f(\ldots,s,\ldots)=f(\ldots,s,\ldots)$ and replace $s$ by $t$ only at the designated position on the right; the two function terms are equivalent. For relational atomic sentences replace the terms position by position, and by symmetry replace in reverse, showing whether it belongs to $T$ is independent of representatives.

> continued in proofs/imp.henkin-completeness.en.10.md
