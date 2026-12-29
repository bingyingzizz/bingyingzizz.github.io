# 把复合映射的三个锥写成分块，显式给出八面体的收缩同伦
`imp.homotopy-category-triangulated` · 推出 · strong 边 · 根 `../`

`def.triangulated-category` 三角范畴 + `def.complex-shift` 复形的平移 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `def.homotopy` 同伦 + `prop.homotopy-ideal` 零伦态射理想 + `prop.triangle-rotation` 三角的旋转与延拓 + `lem.triangle-morphism` 三角态射的性质 → `prop.homotopy-category-triangulated` 同伦范畴的三角结构

由 `prop.homotopy-ideal`，$\mathbf K(\mathcal C)$ 是加法范畴。由 `def.complex-shift`，$[0]=1$，$[m][n]=[m+n]$，且平移逐项作用，因而保持加法。

**TR1 至 TR3。** 按 `def.distinguished-triangle`，导出三角在同构下封闭。TR1 的其余两条、TR2 与 TR3 依次是 `prop.triangle-rotation` 的第 1、3、2、4 条。

> 续见 proofs/imp.homotopy-category-triangulated.2.md
