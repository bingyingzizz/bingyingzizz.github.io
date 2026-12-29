# imp.compactification-order · implication · draft translation

def.compactification + def.hausdorff + prop.compact-hausdorff-closed-map ⇒ prop.compactification-order

Use density to determine the map, then compare the composites

**Uniqueness.** If $p,q$ both extend the given embedding and $p(y)\ne q(y)$, choose in $K_2$ disjoint open neighborhoods $U,V$ of the two image points. Then $p^{-1}(U)\cap q^{-1}(V)$ is an open neighborhood of $y$ and must meet the dense set $e_1(X)$. But the two maps agree on that set, a contradiction.

**Surjectivity.** $K_1$ is compact, $K_2$ Hausdorff. By `prop.compact-hausdorff-closed-map`, $p(K_1)$ is closed. It contains the dense set $e_2(X)$ and hence equals $K_2$.

> continued in proofs/imp.compactification-order.en.2.md
