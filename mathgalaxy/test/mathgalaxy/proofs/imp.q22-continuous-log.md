# 指数函数局部全纯逆与连续性
`imp.q22-continuous-log` · 推出 · strong 边 · 根 `../`

`def.holomorphic-logarithm` 全纯对数 + `prop.exp-local-inverse` 指数函数的局部逆 → `prop.continuous-log-holomorphic` 连续对数的全纯性

在任意 $z_0\in D$，由 `prop.exp-local-inverse`，指数函数在 $L(z_0)$ 的某个邻域 $V$ 上双全纯映至 $h(z_0)$ 的邻域。由 $L$ 连续，缩小 $z_0$ 的邻域使 $L(z)\in V$，此时 $L$ 等于该局部全纯逆与 $h$ 的复合。因此 $L$ 在每点附近全纯，满足 `def.holomorphic-logarithm`。
