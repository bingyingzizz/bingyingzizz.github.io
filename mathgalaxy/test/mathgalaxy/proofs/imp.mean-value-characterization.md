# 与圆盘上 Dirichlet 问题的解比较
`imp.mean-value-characterization` · 推出 · strong 边 · 根 `../`

`thm.dirichlet-disk` 圆盘上的 Dirichlet 问题 + `thm.harmonic-mean-value` 调和函数的均值性质 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.connected-clopen` 连通性的闭开集判据 → `thm.mean-value-characterization` 均值公式刻画调和函数

**第一步：取同边值的调和函数。** 任取闭圆盘 $\overline{B(a,r)}\subset\Omega$。平移后应用圆盘上 Dirichlet 问题的存在性，得到 $\overline{B(a,r)}$ 上的连续函数 $v$，它在 $B(a,r)$ 内调和，在圆周上等于 $u$。令 $w=u-v$。对含于开圆盘 $B(a,r)$ 的每个闭圆盘，$u$ 由假设满足圆周均值公式，$v$ 由调和函数的均值性质满足同一公式，故 $w$ 也满足。

**第二步：$w$ 的最大值不为正。** 闭圆盘有界且闭，因而是紧集。由最值定理，$w$ 在其上取到最大值 $m$。假设 $m>0$。圆周上 $w=0$，故集合

$$E:=\{\,z\in B(a,r):w(z)=m\,\}$$

> 续见 proofs/imp.mean-value-characterization.2.md
