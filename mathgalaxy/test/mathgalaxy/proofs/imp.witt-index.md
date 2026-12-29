# 把全迷向子空间投到每个双曲平面的第二坐标
`imp.witt-index` · 推出 · strong 边 · 根 `../`

`thm.witt-decomposition` Witt 分解定理 + `thm.rank-nullity` 秩-零化度定理 → `cor.witt-index` Witt 指标与双曲平面的个数

写 $V=H^{\perp r}\perp D$，第 $i$ 个双曲平面的标准基记为 $e_i,f_i$。令 $E$ 由所有 $e_i$ 张成，$F$ 由所有 $f_i$ 张成。$E$ 全迷向且维数为 $r$。

任取全迷向子空间 $W$。按向量空间直和 $V=E\oplus F\oplus D$ 投到 $F$，将投影限制到 $W$。若 $e+d$ 在核中，则 $0=\beta(e+d,e+d)=\beta(d,d)$，故非迷向性给出 $d=0$。于是核恰为 $K=W\cap E$。

设 $\dim K=k$。因 $W$ 全迷向，每个投影像 $f$ 都满足 $\beta(a,f)=0$ 对一切 $a\in K$ 成立。$E$ 与 $F$ 的配对矩阵为单位阵，所以取 $K$ 的一组基就给出 $k$ 条独立线性方程，像的维数至多 $r-k$。由秩与零化度公式，$\dim W\le k+(r-k)=r$，而 $E$ 取到上界。
