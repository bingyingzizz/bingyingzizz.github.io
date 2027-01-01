# Ricci Curvature and Scalar Curvature　`def.ricci-curvature`
English entry · root `../`
[in graph](../#n=def.ricci-curvature)　·　[Chinese page (authoritative)](./def.ricci-curvature.md)

Let $(M,g)$ be a Riemannian manifold and $R$ the curvature operator of its Levi-Civita connection (`def.curvature-tensor`). The **Ricci curvature** is

$$\operatorname{Ric}(X,Y) := \operatorname{tr}\bigl(Z\mapsto R(Z,X)Y\bigr) = \sum_{k}\langle R(e_{k},X)Y,e_{k}\rangle ,$$

where $\{e_{k}\}$ is any orthonormal basis (the trace is basis-independent, precisely the similarity invariance of `def.trace`). In components,

$$R_{ij} := R^{k}_{\ kij} = g^{k\ell}R_{kij\ell} .$$

Contracting again gives **scalar curvature**

$$S := \operatorname{tr}_{g}\operatorname{Ric} = g^{ij}R_{ij} .$$

> continued in nodes/def.ricci-curvature.en.3.md
