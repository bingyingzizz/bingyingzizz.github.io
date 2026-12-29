# imp.right-adjoint-limits · implication · draft translation

prop.adjunction-naturality + prop.limit-cone-unique + prop.adjunction-opposite + def.adjoint + def.limit ⇒ thm.right-adjoint-preserves-limits

Transpose cones along the adjunction bijection

Suppose $F \dashv G$, with adjunction isomorphism $\varphi : \operatorname{Hom}_{\mathcal{D}}(F(X), Y) \xrightarrow{\sim} \operatorname{Hom}_{\mathcal{C}}(X, G(Y))$, and let $D : I \to \mathcal{D}$ have limit $(L, p_{i} : L \to D(i))_{i \in I}$. **Goal:** prove that $(G(L),\ G(p_{i}))_{i}$ is a limit of the diagram $G\circ D$ (hence $\varprojlim(G\circ D)$ exists and $G(\varprojlim D)\cong\varprojlim(G\circ D)$; we do not assume in advance that $\varprojlim(G\circ D)$ exists).

> continued in proofs/imp.right-adjoint-limits.en.2.md
