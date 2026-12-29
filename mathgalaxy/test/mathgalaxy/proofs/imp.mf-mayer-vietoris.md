# 形式的短正合列取上同调 $\implies$ 长正合列
`imp.mf-mayer-vietoris` · 推出 · strong 边 · 根 `../`

`def.de-rham-complex` de Rham 上同调 + `thm.smooth-partition-unity` 光滑单位分解 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 → `thm.mayer-vietoris` Mayer–Vietoris 正合列（de Rham）

**形式的短正合列。** 写 $W=U\cap V$，$A=\Omega^*(M)$，$B=\Omega^*(U)\oplus\Omega^*(V)$，$C=\Omega^*(W)$。令 $r$ 为分别限制到 $U,V$ 的映射，$s(u,v)=u|_W-v|_W$。两者都与外微分 $d$ 交换。限制决定整体形式，所以 $r$ 单射。两块在交集上一致恰好可以拼成整体形式，所以 $\ker s=\operatorname{im}r$。

取从属于该开覆盖的光滑单位分解 $\rho_U,\rho_V$。对 $\omega\in C^k$ 令 $b=(\rho_V\omega,-\rho_U\omega)$，两分量分别在 $U$ 与 $V$ 上作零延拓。支撑条件保证第一分量在 $U\setminus V$ 每点附近恒为零，第二分量同理，故延拓光滑。又 $sb=\omega$。于是有逐次正合的复形列 $0\to A\xrightarrow{r}B\xrightarrow{s}C\to0$。

> 续见 proofs/imp.mf-mayer-vietoris.2.md
