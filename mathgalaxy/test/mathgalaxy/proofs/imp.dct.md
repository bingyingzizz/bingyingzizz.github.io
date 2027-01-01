# Fatou $\implies$ 控制收敛定理
`imp.dct` · 推出 · strong 边 · 根 `../`

`lem.fatou` Fatou 引理 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.integrable-domination` 可积控制判据 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `thm.dct` 控制收敛定理

在收敛或任一控制条件失效的可测零集之并上，把函数同时改为零，不改变积分。于是 $|f|\le g$，由 `prop.integrable-domination`，$f$ 可积。先设函数为实值。对非负函数列 $g-f_n$ 及 $g+f_n$ 分别应用 Fatou 引理，利用积分线性得

$$\int g-\int f\le\int g-\limsup_n\int f_n,\qquad \int g+\int f\le\int g+\liminf_n\int f_n.$$

因 $\int g$ 有限，可消去该项，得到 $\limsup_n\int f_n\le\int f\le\liminf_n\int f_n$。复值时，实部和虚部均由同一 $g$ 控制，分别应用实值结论即可。
