# 由泛箭头的唯一分解定义函子
`imp.adjunction-universal-arrows` · 推出 · strong 边 · 根 `../`

`def.universal-arrow` 泛箭头 + `prop.adjunction-triangles` 单位、余单位与三角等式 + `prop.adjunction-opposite` 伴随的对偶 + `def.adjoint` 伴随函子 + `def.adjunction-unit` 单位与余单位 → `prop.adjunction-universal-arrows` 泛箭头与伴随

**第 1 条。** 由 `prop.adjunction-triangles`，伴随双射为 $\Phi(u)=G(u)\eta_X$。它是从 $\operatorname{Hom}_{\mathcal D}(F(X),Y)$ 到 $\operatorname{Hom}_{\mathcal C}(X,G(Y))$ 的双射，也就是说每个 $f:X\to G(Y)$ 都恰有一个 $u$ 使 $G(u)\eta_X=f$。这正是说 $(F(X),\eta_X)$ 是从 $X$ 到 $G$ 的泛箭头。

> 续见 proofs/imp.adjunction-universal-arrows.2.md
