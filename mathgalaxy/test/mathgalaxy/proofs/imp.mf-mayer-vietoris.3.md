# 形式的短正合列取上同调 $\implies$ 长正合列
`imp.mf-mayer-vietoris` · 推出 · strong 边 · 根 `../`

`def.de-rham-complex` de Rham 上同调 + `thm.smooth-partition-unity` 光滑单位分解 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 → `thm.mayer-vietoris` Mayer–Vietoris 正合列（de Rham）

- 在 $H^k(B)$ 处，$sr=0$ 给出一个包含。若 $db=0$ 且 $sb=d\eta$，取 $sv=\eta$，则 $b-dv=ru$，由 $r$ 单射得 $du=0$。故 $[b]=r^*[u]$。
- 在 $H^k(C)$ 处，若有闭提升，则连接像为零。反之，若 $\delta[\omega]=0$，则上面的 $a=du$，从而 $b-ru$ 是 $\omega$ 的闭提升。
- 在 $H^{k+1}(A)$ 处，$ra=db$ 表明连接像落在 $r^*$ 的核中。反之，若 $da=0$ 且 $ra=db$，则 $s b$ 闭，且用 $b$ 提升它恰得 $\delta[sb]=[a]$。

这里逐项验证实向量空间上链复形的情形；这正是 `thm.long-exact` 对上述短正合列的特例。
