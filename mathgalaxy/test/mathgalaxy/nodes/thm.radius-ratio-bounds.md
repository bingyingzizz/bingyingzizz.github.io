# 收敛半径的比值上下界　`thm.radius-ratio-bounds`
收敛半径的比值上下界
layer 31 · 定理 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=thm.radius-ratio-bounds)　·　[节点索引](../index.md)

所属主题 · [幂级数](./def.power-series.md)

设幂级数 $\sum a_n(x-x_0)^n$ 的系数 $a_n$ 全部非零，$R$ 为其收敛半径。则 $\liminf|a_n/a_{n+1}|\le R\le\limsup|a_n/a_{n+1}|$。特别地，若极限 $\lim|a_n/a_{n+1}|$ 在 $[0,+\infty]$ 中存在，则它等于 $R$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.radius-ratio-bounds.2.md)

refs: W. Rudin, Principles of Mathematical Analysis, 3rd ed., Theorems 3.37 and 3.39 (ratio and root bounds, power-series radius)

## 说明
上下界可能同时严格。例如 $a_{2k}=1$、$a_{2k+1}=2$ 时，相邻系数的比值在 $1/2$ 和 $2$ 之间交替。因 $1\le |a_n|^{1/n}\le 2^{1/n}$ 且 $2^{1/n}\to1$，由 `thm.convergence-radius` 知收敛半径为一。

引用：`thm.radius-ratio-bounds`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
