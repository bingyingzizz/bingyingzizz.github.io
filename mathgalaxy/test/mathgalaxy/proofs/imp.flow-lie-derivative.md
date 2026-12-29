# 用流的群性质把任意时刻的导数化到零时刻
`imp.flow-lie-derivative` · 推出 · strong 边 · 根 `../`

`def.lie-derivative` Lie 导数 + `thm.maximal-flow` 极大流定理 + `prop.differential-chain-rule` 切映射的链式法则 + `def.tensor-pullback` 张量场的拉回 + `prop.tensor-pullback-laws` 张量拉回的运算律 → `prop.flow-lie-derivative` 沿流拉回的时间导数

**(1)** 固定 $p$ 与 $t$，记 $q=\varphi_t(p)$。由 `thm.maximal-flow`，极大流的定义域开，且对充分小的 $h$，在 $p$ 的某个邻域上 $\varphi_{t+h}=\varphi_h\circ\varphi_t$。由 `prop.differential-chain-rule`，$(\mathrm d\varphi_{t+h})_p=(\mathrm d\varphi_h)_q\circ(\mathrm d\varphi_t)_p$，由 `prop.tensor-pullback-laws` 的复合律和拉回的定义得
$$(\varphi_{t+h}^*T)_p=L\bigl((\varphi_h^*T)_q\bigr),$$
其中 $L$ 把 $q$ 处的张量经 $(\mathrm d\varphi_t)_p$ 拉回到 $p$ 处。$L$ 是两个有限维空间之间的线性映射，且与 $h$ 无关，所以可与对 $h$ 的求导交换。在 $h=0$ 处求导，右边成为 

> 续见 proofs/imp.flow-lie-derivative.2.md
