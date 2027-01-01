# imp.no-universal-set · implication · reviewed translation

ax.sep ⇒ prop.no-universal-set

Perform the Russell construction inside a given set

Apply `ax.sep` to the formula $x\notin x$ and define $R=\{x\in A:x\notin x\}$. By construction $R\subseteq A$, and for every $x$ we have
$$x\in R\iff(x\in A\wedge x\notin x).$$
If $R\in A$, substituting $x=R$ gives $R\in R\iff R\notin R$, a contradiction. Therefore $R\notin A$.

Suppose a set $V$ contained all sets as its elements. Taking $A=V$ produces a set outside $V$, namely $R$, a contradiction. The axiom of foundation is not required.

[Chinese original](./imp.no-universal-set.md)
