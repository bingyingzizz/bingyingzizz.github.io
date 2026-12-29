# 在两种加细映射之间逐位换接
`imp.cech-refinement-map` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.homotopy` 同伦 → `prop.cech-refinement-map` 加细映射诱导的 Čech 映射

- 若 $l<k$，得到 $W_{k-1}(J\setminus j_l)$。它在 $(dhc)_J$ 中的符号为 $(-1)^{l+k-1}$，两项相消。
- 若 $l>k+1$，记 $m=l-1$，得到 $W_k(J\setminus j_m)$，符号为 $(-1)^{k+m+1}$。它在 $(dhc)_J$ 中的符号为 $(-1)^{m+k}$，两项相消。
- 若 $l=k$，剩下 $T_k=(a(j_0),\ldots,a(j_{k-1}),b(j_k),\ldots,b(j_p))$，符号为正。若 $l=k+1$，剩下 $T_{k+1}$，符号为负。

前两类恰好用尽 $(dhc)_J$ 的各项。对 $k$ 求和，第三类只剩 $T_0$ 与 $T_{p+1}$，故
$$dh+hd=b^*-a^*.$$
$p=0$ 时 $h$ 在零次为零，左边是 $(hdc)_{j_0}$，它等于 $c$ 的 $b(j_0)$ 分量与 $a(j_0)$ 分量的拉回之差，公式同样成立。这证明第一条。

> 续见 proofs/imp.cech-refinement-map.3.md
