# 加法函子保映射锥与同伦
`imp.additive-functor-preserves-triangles` · 推出 · strong 边 · 根 `../`

`def.additive-functor` 加法函子 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `prop.additive-iff-preserves-biproduct` 加法函子的刻画 + `def.homotopy` 同伦 → `prop.additive-functor-preserves-triangles` 加法函子保导出三角

**$F$ 保同伦。** 由 `def.homotopy`，若 $f - g = d h + h d$，则由 `def.additive-functor` $Ff - Fg = (Fd)(Fh) + (Fh)(Fd)$。所以逐项作用给出函子 $\mathbf{K}(\mathcal{C}) \to \mathbf{K}(\mathcal{C}')$。

> 续见 proofs/imp.additive-functor-preserves-triangles.2.md
