# imp.cantor · implication · draft translation

- If $a_0 \in D$: by the definition of $D$, $a_0 \notin f(a_0) = D$, a contradiction;
- If $a_0 \notin D = f(a_0)$: then $a_0$ satisfies “$a \notin f(a)$”, so by definition $a_0 \in D$, a contradiction.

Both cases are contradictory, so there is no surjection, let alone a bijection; that is, $\#A \ne \#\mathcal{P}(A)$. Together with ① this gives $\#A < \#\mathcal{P}(A)$. ∎

> Why $D$ is called the “diagonal set”: rows and columns are both indexed by $A$, and each row records whether the image of its index under the map (an element of $\mathcal{P}(A)$) contains each column index. The diagonal records “$a \in f(a)$”, and $D$ takes the **diagonal** of this table and negates it entry by entry.

[Chinese original](./imp.cantor.md)
