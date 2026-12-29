# 显式的收缩同伦与锥的锥
`imp.triangle-rotation` · 推出 · strong 边 · 根 `../`

`def.mapping-cone` 映射锥 + `def.distinguished-triangle` 导出三角 + `def.homotopy` 同伦 → `prop.triangle-rotation` 三角的旋转与延拓

按`def.mapping-cone`的分块约定，锥三角记为 $K \xrightarrow{f} L \xrightarrow{\iota} M(f) \xrightarrow{\pi} K[1]$。以下分量均表示直和的矩阵分块，无需假定加法范畴的对象有元素。三角的等式在 $\mathbf{K}(\mathcal{C})$ 中理解。

**1.** $M(1_{K})^{n} = K^{n+1} \oplus K^{n}$，$d(k, l) = (-dk,\ k + dl)$。令 $s(k, l) = (l, 0)$，则
$$(ds + sd)(k,l) = (-dl,\ l) + (k + dl,\ 0) = (k, l),$$
故 $M(1_{K}) \cong 0$。于是 $K \xrightarrow{1} K \to 0 \to K[1]$ 同构于 $1_{K}$ 的锥三角。

> 续见 proofs/imp.triangle-rotation.2.md
