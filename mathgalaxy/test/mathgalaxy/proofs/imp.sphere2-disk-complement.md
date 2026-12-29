# 从盘心投影并拉回平面圆盘
`imp.sphere2-disk-complement` · 推出 · strong 边 · 根 `../`

`prop.stereographic-homeomorphism` 球极投影是同胚 + `thm.jordan-curve` Jordan 曲线定理 + `thm.jordan-schoenflies` Jordan–Schönflies 定理 → `prop.sphere2-disk-complement` 球面挖盘后是闭圆盘

设 $D$ 是球面上的闭坐标盘，$p$ 是其中心。旋转球面使 $p$ 成为北极，按 `prop.stereographic-homeomorphism` 从 $p$ 作球极投影。盘边投成平面 Jordan 曲线。由 `thm.jordan-curve`，其补集恰有两个连通分量。$\operatorname{int}D\setminus\{p\}$ 和 $S^2\setminus D$ 是两个非空不交的开集，投影后分割补集，所以各占一个分量。前者含有极点的一个开邻域删去该点后的部分，投影无界，故后者投成有界分量。

> 续见 proofs/imp.sphere2-disk-complement.2.md
