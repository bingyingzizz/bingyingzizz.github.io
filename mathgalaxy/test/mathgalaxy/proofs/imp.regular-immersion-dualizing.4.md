# Koszul 复形 $\implies$ 正则闭浸入的对偶复形
`imp.regular-immersion-dualizing` · 推出 · strong 边 · 根 `../`

`thm.f-shriek-existence` 紧支撑推前的存在性 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `prop.koszul-regular-resolution` 正则序列的 Koszul 消解 + `prop.exterior-complementary-perfect-pairing` 互补次数外幂的完美配对 → `prop.regular-immersion-dualizing` 正则闭浸入的对偶复形

**换生成元。** 若 $s'_j=\sum_i u_{ij}s_i$，则 $e'_j\mapsto\sum_i u_{ij}e_i$ 诱导两个消解间提升 $A$ 上恒等映射的链映射。最高外幂上它乘以 $\det U$，其中 $U=(u_{ij})$。模 $I$ 后这正是两组余法基的行列式变换。取对偶时两处同时取对偶，所以得到的识别与生成元无关。局部同构因而粘合成 $\operatorname{RHom}_R(A,R)\simeq\det_A(I/I^2)^*[-c]$。
