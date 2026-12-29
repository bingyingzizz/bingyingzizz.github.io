# 用共轭相位构造测试函数，分别估计有限指数与无穷指数
`imp.bounded-gives-lq` · 推出 · strong 边 · 根 `../`

`thm.holder` Hölder 不等式 + `thm.dct` 控制收敛定理 + `thm.mct` 单调收敛定理 + `prop.semifinite-part` 半有限部分的基本性质 + `thm.simple-approximation` 简单函数逼近 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.set-distributive-laws` 并与交的分配律 → `prop.bounded-functional-gives-lq` 积分泛函的有界性判据

**(a) $\{g\ne0\}$ 是 σ-有限集。** 这是假设之一；若只假设 $\mu$ 半有限，则对每个 $\varepsilon>0$ 有 $\mu(\{|g|>\varepsilon\})<\infty$：否则 $E_\varepsilon=\{|g|>\varepsilon\}$ 测度无穷，由 `prop.semifinite-part` 知半有限部分等于原测度，故对任意 $C>0$ 可取 $B\subseteq E_\varepsilon$ 使 $C<\mu(B)<\infty$，令

$$f = \mu(B)^{-1/p}\,\chi_B s,\qquad \|f\|_p=1,$$

> 续见 proofs/imp.bounded-gives-lq.5.md
