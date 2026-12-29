# imp.recursion-wellorder · implication · draft translation

def.wellorder + ax.repl + ax.sep + def.pair + def.initial-segment ⇒ thm.recursion-wellorder

Well-ordering $\implies$ recursion theorem

Call a function a local solution if its domain is an initial segment of $W$ and it satisfies the recursion on that segment. We allow the empty initial segment.

**Compatibility.** Any two local solutions agree on the intersection of their domains. Otherwise, take the least point $v$ where they differ. They agree on $W_{<v}$, so applying the same operation $G$ gives equal values at $v$, a contradiction. This argument also proves uniqueness on all of $W$.

> continued in proofs/imp.recursion-wellorder.en.2.md
