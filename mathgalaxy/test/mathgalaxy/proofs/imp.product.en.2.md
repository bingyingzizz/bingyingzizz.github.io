# imp.product · implication · draft translation

$$C = \{ z \in \mathcal{P}(\mathcal{P}(A \cup B)) : \exists a \in A, \exists b \in B, z = (a, b) \}$$

If $a\in A$ and $b\in B$, step 2 gives $(a,b)\in\mathcal{P}(\mathcal{P}(A \cup B))$, hence $(a,b)\in C$. Conversely, every element of $C$ is by definition such an ordered pair. By the definition of `def.cartesian-product`, $C$ is exactly $A\times B$. Sets satisfying the same membership condition have the same elements and are equal by extensionality, so $C$ is unique.

If both $A,B$ are nonempty, choose $a\in A$ and $b\in B$. Then $(a,b)\in A\times B$, so the product is nonempty. Conversely, if the product has an element, it is some $(a,b)$ with $a\in A$ and $b\in B$, so both factors are nonempty. ∎

> continued in proofs/imp.product.en.3.md
