# 由边缘映射的核与像逐处验证正合
`imp-link.degrow-fiveterm` · 推出 · strong 边 · 根 `../`

`def.spectral-sequence` 谱序列 + `prop.spectral-edge-maps` 谱序列的边缘映射 → `prop.five-term-spectral-sequence` 谱序列的五项正合列

取 `prop.spectral-edge-maps` 在总次数一、二处的边缘映射。以下 $r\ge2$，微分 $d_r$ 的双次数为 $(r,1-r)$。

**在前两项。** 进入 $(1,0)$ 的 $d_r$ 来自 $(1-r,r-1)$，横坐标为负，故全为零。所以 $E_2^{1,0}\to H^1$ 单，像为 $F^1H^1$。边缘映射 $H^1\to E_2^{0,1}$ 的核也是 $F^1H^1$，故列在 $E_2^{1,0}$ 与 $H^1$ 处正合。

**在第三项。** 从 $(0,1)$ 出发的 $d_r$ 落在 $(r,2-r)$，$r\ge3$ 时纵坐标为负。因此 $E_\infty^{0,1}=\ker d_2$，而它正是 $H^1\to E_2^{0,1}$ 的像。

> 续见 proofs/imp-link.degrow-fiveterm.2.md
