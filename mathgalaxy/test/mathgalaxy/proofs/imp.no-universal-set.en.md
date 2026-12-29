# imp.no-universal-set · implication · draft translation

ax.sep ⇒ prop.no-universal-set

Perform the Russell construction inside a given set

For the formula $x\notin x$, apply the `ax.sep` and let $R=\{x\in A:x\notin x\}$. By construction, $R\subseteq A$, and for every $x$ we have
$$x\in R\iff(x\in A\wedge x\notin x).$$
If $R\in A$, substituting $x=R$ gives $R\in R\iff R\notin R$, a contradiction. Thus $R\notin A$.

If a set $V$ contained every set, taking $A=V$ would yield a set outside $V$, namely $R$, a contradiction. This argument does not require foundation.

[Chinese original](./imp.no-universal-set.md)
