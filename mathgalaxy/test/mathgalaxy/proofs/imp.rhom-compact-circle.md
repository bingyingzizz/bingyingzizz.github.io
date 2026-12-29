# Pontryagin 双对偶与圆群连接映射
`imp.rhom-compact-circle` · 推出 · strong 边 · 根 `../`

`prop.pontryagin-discrete-compact-duality` 离散群与紧群的对偶 + `thm.pontryagin-van-kampen` Pontryagin–van Kampen 对偶 + `prop.rhom-discrete-circle` 离散群到圆群的内部导出 Hom + `prop.rhom-dual-tensor` 离散对偶的导出 Hom 与导出张量 + `prop.cond-torus-exact` 圆群的凝聚态短正合列 + `prop.rhom-chaus-banach-zero` 紧阿贝尔群到实 Banach 空间的导出 Hom 消失 → `prop.rhom-compact-circle` 紧群到圆群及整数群的内部导出 Hom

由 `prop.pontryagin-discrete-compact-duality`，$D=K^\vee$ 离散，且 $|D|\le 2^{\max(|K|,\aleph_0)}<\kappa$。由 `prop.rhom-discrete-circle` 和 `thm.pontryagin-van-kampen` 的求值同构，
$$\operatorname{RHom}(D,T)\simeq D^\vee\simeq K.$$
在 `prop.rhom-dual-tensor` 取 $M=D,N=\mathbb Z$，以凝聚态 $\mathbb Z$ 为张量单位，得 $\operatorname{RHom}(K,\mathbb Z)\simeq D[-1]$。

> 续见 proofs/imp.rhom-compact-circle.2.md
