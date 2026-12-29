# 用参数切向量和叉积构造适配标架
`imp.dg-frame-exists` · 推出 · strong 边 · 根 `../`

`def.regular-surface` 曲面与参数化 + `def.adapted-frame` 适配标架 + `prop.cross-product-laws` 叉积的运算律 → `prop.adapted-frame-exists` 曲面片上适配标架的存在性

取 $e_1=r_u/\|r_u\|$，$e_3=n=(r_u\times r_v)/\|r_u\times r_v\|$，再取 $e_2=n\times e_1$。正则性保证两处分母在 $U$ 上处处非零。由 `prop.cross-product-laws`，$n$ 与 $r_u,r_v$ 都正交，$e_2$ 是与 $n,e_1$ 都正交的单位向量。于是三个向量逐点标准正交，前两个张成切平面，第三个是指定的单位法向，满足适配标架的条件。对 $C^k$ 曲面片，一阶偏导为 $C^{k-1}$，叉积及除以非零范数保持这一正则性。
