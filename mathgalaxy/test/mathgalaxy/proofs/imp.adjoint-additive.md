# 由伴随保极限与余极限
`imp.adjoint-additive` · 推出 · strong 边 · 根 `../`

`def.adjoint` 伴随函子 + `def.additive-functor` 加法函子 + `def.additive-category` 加法范畴 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.additive-iff-preserves-biproduct` 加法函子的刻画 + `prop.adjunction-triangles` 单位、余单位与三角等式 → `prop.adjoint-additive` 伴随函子都加法

右伴随保持极限，故 $G$ 保持有限积。对反范畴中的伴随 $G^{\mathrm{op}}\dashv F^{\mathrm{op}}$ 应用同一定理，得 $F$ 保持有限余积。这里包括空积和空余积。两边都是加法范畴，由加法函子的刻画，保持有限积的 $G$ 和保持有限余积的 $F$ 都是加法函子。

> 续见 proofs/imp.adjoint-additive.2.md
