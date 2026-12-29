# 形式的短正合列取上同调 $\implies$ 长正合列
`imp.mf-mayer-vietoris` · 推出 · strong 边 · 根 `../`

`def.de-rham-complex` de Rham 上同调 + `thm.smooth-partition-unity` 光滑单位分解 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 → `thm.mayer-vietoris` Mayer–Vietoris 正合列（de Rham）

**连接同态。** 对闭形式 $\omega\in C^k$ 取任意提升 $sb=\omega$。因 $sdb=d\omega=0$，有唯一 $a\in A^{k+1}$ 满足 $ra=db$。由 $rda=0$ 得 $da=0$。定义 $\delta[\omega]=[a]$。用上述显式提升，$a$ 在两块上分别等于 $d(\rho_V\omega)$ 与 $-d(\rho_U\omega)$。若改取提升 $b+ru$，则 $a$ 改为 $a+du$。若代表元改为 $\omega+d\eta$，取 $sv=\eta$，则提升 $b+dv$ 给出相同的 $a$。故定义良好，提升的线性组合又表明 $\delta$ 线性。

**逐项正合性。** 约定负次数的空间为零。

> 续见 proofs/imp.mf-mayer-vietoris.3.md
