# 双向旋转三角，直接检验可表函子的正合性
`imp.cohomological-functor-sequence` · 推出 · strong 边 · 根 `../`

`def.cohomological-functor` 上同调函子 + `prop.triangle-rotation` 三角的旋转与延拓 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `def.homotopy` 同伦 + `prop.homotopy-ideal` 零伦态射理想 → `prop.cohomological-functor-sequence` 三角的长正合列

**长正合列。** 由 `prop.triangle-rotation`，导出三角向前或向后旋转任意次仍为导出三角。三次旋转将各项平移一次，箭头带负号。每个连续三项都是某个旋转的前三项，至多相差箭头的符号。加法函子保持负号，乘以 $-1$ 不改变像与核，故按 `def.cohomological-functor`，每处都正合。

> 续见 proofs/imp.cohomological-functor-sequence.2.md
