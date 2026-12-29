# imp.profinite-kernel-basis · implication · draft translation

def.profinite-group + def.product-topology + prop.discrete-hom-open-kernel ⇒ lem.profinite-kernel-basis

Control finitely many coordinates with a common upper bound

The projection $p_i$ is a continuous group homomorphism, so its kernel $\ker p_i$ is normal. As $C_i$ is discrete, this kernel is open by `prop.discrete-hom-open-kernel`.

Let $V$ be a neighborhood of the identity. By definition of the product topology there is a finite index set $T$ such that all $x\in G$ satisfying $p_i(x)=e$ ($i\in T$) are in $V$. Choose $j$ an upper bound of $T$. If $p_j(x)=e$, then for each $i\in T$ we have $p_i(x)=f_{ij}(p_j(x))=e$, hence $\ker p_j\subseteq V$. ∎

[Chinese original](./imp.profinite-kernel-basis.md)
