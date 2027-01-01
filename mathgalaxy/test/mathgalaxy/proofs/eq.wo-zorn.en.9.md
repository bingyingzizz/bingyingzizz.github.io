# eq.wo-zorn · equivalence · draft translation

3. By `lem.zorn`, take a maximal element $(W, \preceq )$.
4. If $W \ne X$, choose $x \in X \setminus W$, and define an order on $W \cup \{x\}$: on $W$ preserve $\preceq$, add $x\preceq x$, and stipulate that every $w \in W$ satisfies $w\preceq x$ (putting $x$ at the top).

If a nonempty subset meets $W$, take the least element of its intersection with $W$. Otherwise the subset consists only of $x$. Thus this is still a well-order and is a strict extension of $(W, \preceq )$, contradicting maximality.

Therefore $W = X$, and $X$ has been well-ordered.

∎

[Chinese original](./eq.wo-zorn.md)
