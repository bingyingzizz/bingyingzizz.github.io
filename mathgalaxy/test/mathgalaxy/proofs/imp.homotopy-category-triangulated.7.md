# 把复合映射的三个锥写成分块，显式给出八面体的收缩同伦
`imp.homotopy-category-triangulated` · 推出 · strong 边 · 根 `../`

`def.triangulated-category` 三角范畴 + `def.complex-shift` 复形的平移 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `def.homotopy` 同伦 + `prop.homotopy-ideal` 零伦态射理想 + `prop.triangle-rotation` 三角的旋转与延拓 + `lem.triangle-morphism` 三角态射的性质 → `prop.homotopy-category-triangulated` 同伦范畴的三角结构

**TR4，一般情形。** 设给定的三角如 `def.triangulated-category` 中所写。为同伦类 $f,g$ 各取代表，并用代表的复合作为 $gf$ 的代表。由 TR3，两端取恒等映射，得到从三个给定三角到相应锥三角的三角态射，第三分量记为
$$w_1:Q_1\to M(f),\qquad w_2:Q_2\to M(gf),\qquad w_3:Q_3\to M(g).$$
由 `lem.triangle-morphism`，它们都是 $\mathbf K(\mathcal C)$ 中的同构。令 $a'=w_2^{-1}aw_1$，$b'=w_3^{-1}bw_2$。由 $w_1p_1=\iota_f$、$\pi_fw_1=d_1$ 及另外两组类似的等式，


> 续见 proofs/imp.homotopy-category-triangulated.8.md
