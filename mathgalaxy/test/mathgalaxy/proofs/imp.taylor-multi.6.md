# 沿线段的一元 Taylor 公式与混合偏导对称性
`imp.taylor-multi` · 推出 · strong 边 · 根 `../`

`thm.taylor` Taylor 公式 + `thm.chain-rule-multi` 多元链式法则 + `thm.mixed-partials` 混合偏导相等 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 → `thm.taylor-multi` 多元 Taylor 公式

$|R_k(h)| \le C\|h\|^{k+1} = O(\|h\|^{k+1})$。∎

> 第 3 步把有序坐标指标按各坐标出现的次数归并。对每个多重指标，排列所给的相同项共有 $j!/\alpha!$ 个。再除以普通阶乘 $j!$ 并逐阶相加，便得到 $\sum_{|\alpha|\le k}\frac{D^{\alpha}f}{\alpha!}h^{\alpha}$。
