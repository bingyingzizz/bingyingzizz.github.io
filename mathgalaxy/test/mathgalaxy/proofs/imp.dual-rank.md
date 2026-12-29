# 把像上的泛函延拓到整个陪域
`imp.dual-rank` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.annihilator-dimension` 零化子的维数与二重零化子 + `thm.rank-nullity` 秩-零化度定理 + `prop.kernel-image-vs` 线性映射的核、像与单满射判据 + `prop.dual-map-laws` 对偶映射的线性与反变性 → `prop.dual-rank` 对偶映射的像与秩

由 `prop.kernel-image-vs`，核与像都是子空间。由对偶映射的线性，$T^{\ast}$ 的像是子空间。每个 $\psi\circ T$ 都在 $\ker T$ 上为零。反之，若 $\varphi$ 在核上为零，则 $Tx\mapsto\varphi(x)$ 定义了像上的线性泛函，因为 $Tx=Ty$ 时 $x-y$ 在核中，故 $\varphi(x)=\varphi(y)$，而 $aTx+Ty=T(ax+y)$ 的值为 $a\varphi(x)+\varphi(y)$。扩充像的一组基为 $W$ 的基，在新增基向量上指定值为零，由线性延拓定理得到延拓 $\psi$。于

> 续见 proofs/imp.dual-rank.2.md
