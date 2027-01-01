# 由局部零点稳定性得到单叶极限性质
`imp.univalent-limit` · 推出 · strong 边 · 根 `../`

`thm.weierstrass-convergence` Weierstrass 收敛性定理 + `thm.hurwitz` Hurwitz 定理 → `prop.univalent-limit` 单叶全纯函数的内闭一致极限

由 `thm.weierstrass-convergence`，极限 $f$ 全纯。设 $f$ 非常数。若 $f(z_1)=f(z_2)=w$ 且 $z_1\ne z_2$，取 $z_1,z_2$ 分别在 $\Omega$ 中的两个不交开邻域。由于 $f-w$ 不恒为零，且 $f_n-w$ 在每个紧子集上一致收敛到 $f-w$，由 `thm.hurwitz` 的局部零点结论，对于充分大的 $n$，$f_n-w$ 在这两个邻域内各有一个零点。于是 $f_n$ 在两个不同点取值 $w$，与其单射性矛盾。因此 $f$ 是单射。
