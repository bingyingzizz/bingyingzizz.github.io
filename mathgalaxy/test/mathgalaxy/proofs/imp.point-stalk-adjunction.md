# 计算点的推前与茎的伴随，并检验左伴随反例
`imp.point-stalk-adjunction` · 推出 · strong 边 · 根 `../`

`prop.lex-continuous-topos-morphism` 保有限极限的连续函子与景态射 + `def.stalk` 茎与芽 + `prop.left-adjoint-unique` 左伴随唯一 + `def.sheaf` 层 + `def.natural-transformation` 自然变换 + `def.filtered-category` 滤过范畴 + `prop.filtered-exact` 滤过余极限正合 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 → `prop.topos-morphism-point` 点给出的拓扑斯态射

由 `prop.lex-continuous-topos-morphism`，点 $x$ 给出拓扑斯态射，其直像满足 $(x_*E)(U)=E(x^{-1}(U))$，其中 $E$ 看作单点空间上整体截面为 $E$ 的层。若 $x\in U$，则 $x^{-1}(U)$ 是全空间，截面为 $E$。若 $x\notin U$，则 $x^{-1}(U)$ 是空开集，由空覆盖的层条件，截面为单点集。

> 续见 proofs/imp.point-stalk-adjunction.2.md
