# imp.cantor · implication · draft translation

- If $a_0 \in D$, by the definition of $D$ we have $a_0 \notin f(a_0) = D$, a contradiction;
- if $a_0 \notin D = f(a_0)$, then $a_0$ satisfies '$a \notin f(a)$', so by definition $a_0 \in D$, again a contradiction.

Both cases contradict the assumption, so no surjection and hence no bijection exists, i.e. $\#A \ne \#\mathcal{P}(A)$. Together with ① this gives $\#A < \#\mathcal{P}(A)$. ∎

> Why $D$ is called the diagonal set: index rows and columns by $A$. Each row records whether the image (in $\mathcal{P}(A)$) of its index contains each column index. Diagonal entries record '$a \in f(a)$', and $D$ negates each entry along the **diagonal**.

[Chinese original](./imp.cantor.md)
