# 正方形的交换子配边给出一个环柄
`dep.eulerchargenus-torus` · 推出 · strong 边 · 根 `../`

`prop.homeomorphism-criteria` 连续双射的同胚判据 + `def.genus` 亏格 + `prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.standard-polygon-homology` 标准配边多边形的同调 + `prop.eulerchar-genus` Euler 示性数与亏格 + `thm.pi1-circle` 圆周的基本群 → `ex.torus` 环面 T²

映射 $(s,t)\mapsto(e^{2\pi i s},e^{2\pi i t})$ 把闭单位正方形满射到 $S^1\times S^1$，其纤维正是把两组对边各按平移粘合所得的等价类。商紧、靶 Hausdorff，诱导的连续双射是同胚。

沿边界读得 $aba^{-1}b^{-1}$。由标准配边多边形的计算，这是闭可定向曲面，$H_1(T^2;\mathbb Z)\cong\mathbb Z^2$。这两个无限循环群的直和具有自由秩二，按亏格的定义得 $g=\tfrac12\cdot2=1$，代入可定向曲面的 Euler 公式得 $\chi(T^2)=2-2\cdot1=0$。

> 续见 proofs/dep.eulerchargenus-torus.2.md
