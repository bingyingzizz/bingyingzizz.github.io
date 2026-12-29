# 平方字同调公式的二因子情形
`imp.klein-bottle-homology` · 推出 · strong 边 · 根 `../`

`prop.klein-bottle-decomposition` 克莱因瓶的连通和分解 + `prop.standard-polygon-homology` 标准配边多边形的同调 + `thm.homotopy-invariance` 同伦不变性 → `prop.klein-bottle-homology` 克莱因瓶的整同调

将圆盘的四条边按平方字 $aabb$ 粘合，记所得商为 $Y$。由 `prop.standard-polygon-homology` 的平方字情形（$k=2$），$Y$ 为两个实射影平面的连通和，其一次整同调群为 $\mathbb Z^{2-1}\oplus\mathbb Z/2$，二次整同调群为零。由 `prop.klein-bottle-decomposition` 对所有坐标盘与边界同胚的结论，$Y$ 与 $K$ 同胚。互逆同胚当然给出同伦等价，由 `thm.homotopy-invariance`，两者整同调分别同构，得到所述公式。
