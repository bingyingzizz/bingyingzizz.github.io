# 在两种加细映射之间逐位换接
`imp.cech-refinement-map` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.homotopy` 同伦 → `prop.cech-refinement-map` 加细映射诱导的 Čech 映射

**互为加细。** 设 $a$ 从 $\mathfrak V$ 到 $\mathfrak U$，$a'$ 从 $\mathfrak U$ 到 $\mathfrak V$。复合 $a'^*a^*$ 由 $\mathfrak U$ 到自身的一个加细映射诱导，由第一条它与恒等映射同伦。另一复合同理，故 $a^*$ 是同伦等价。

**某一支有截面。** 设 $s:X\to U_i$ 满足 $u_is=1_X$。单成员族 $(1_X)$ 经 $s$ 加细 $\mathfrak U$，而 $\mathfrak U$ 经各成员 $u_{i'}$ 加细 $(1_X)$。由第二条，两个 Čech 复形同伦等价。族 $(1_X)$ 的复形每次都是 $P(X)$，第 $n$ 次微分是 $\sum_{k=0}^{n+1}(-1)^k$ 倍恒等，即 $n$ 为偶数时为零、为奇数时为恒等。故零次上同调为 $P(X)$，正次上同调为零。
